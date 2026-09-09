using concord_api.Data;
using concord_api.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public class CreateQuestionHandler(ConcordDbContext db)
    : IRequestHandler<CreateQuestionCommand, CreateQuestionCommandResponse>
{
    public async Task<CreateQuestionCommandResponse> Handle(CreateQuestionCommand command,
        CancellationToken cancellationToken)
    {
        var questionSet =
            await db.QuestionSets.FirstOrDefaultAsync(questionSet => questionSet.Id == command.SetId,
                cancellationToken);
        questionSet ??= await CreateNewQuestionSet(command.UserId, cancellationToken);


        var questionCountOfSet = db.Questions.Count(question => question.SetId == questionSet.Id);
        var newQuestion = await CreateNewQuestion(command, questionSet.Id, questionCountOfSet + 1, cancellationToken);

        var response = new CreateQuestionCommandResponse(
            true,
            "Question created successfully",
            questionSet.Id,
            newQuestion.Id
        );

        return await Task.FromResult(response);
    }

    private async Task<Question> CreateNewQuestion(CreateQuestionCommand command, Guid setId, int position,
        CancellationToken cancellationToken)
    {
        var question = new Question
        {
            Id = Guid.NewGuid(),
            SetId = setId,
            Kind = command.QuestionKind,
            QuestionText = command.QuestionText,
            Difficulty = command.Difficulty,
            Explanation = command.Explanation,
            Position = position,
            CreatedAt = DateTime.UtcNow,
            Spec = command.Spec
        };

        db.Questions.Add(question);
        await db.SaveChangesAsync(cancellationToken);
        return question;
    }

    private async Task<QuestionSet> CreateNewQuestionSet(string UserId, CancellationToken cancellationToken)
    {
        var questionSet = new QuestionSet
        {
            Id = Guid.NewGuid(),
            Title = "Untitled",
            Description = "No description",
            UserId = UserId,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.QuestionSets.Add(questionSet);
        await db.SaveChangesAsync(cancellationToken);
        return questionSet;
    }
}