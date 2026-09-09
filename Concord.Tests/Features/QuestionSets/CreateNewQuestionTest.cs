using System.Net;
using concord_api.Features.QuestionSets.Queries.GetQuestions;
using FluentAssertions;

namespace Concord.Tests.Features.QuestionSets;

public class CreateNewQuestionTest(ContainerWebAppFixture factory) : IClassFixture<ContainerWebAppFixture>
{
    [Fact]
    public async Task CreatingMcqQuestion_ThenFetchingBySetId_ReturnsTheCreatedQuestion()
    {
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest();
        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);
        createResponse.IsSuccessStatusCode.Should().BeTrue();


        var created = await createResponse.Content.ReadFromJsonAsync<CreateQuestionCommandResponse>();
        created.Should().NotBeNull();
        created.QuestionId.Should().NotBeEmpty();
        created.QuestionSetId.Should().NotBeEmpty();


        var getResponse = await factory.Client.GetAsync(GetQuestionsUrl(created.QuestionSetId.ToString()));
        getResponse.IsSuccessStatusCode.Should().BeTrue();

        var fetchedQuestions = await getResponse.Content.ReadFromJsonAsync<GetQuestionsResponse>();
        fetchedQuestions.Should().NotBeNull();
        fetchedQuestions.Questions.Should().NotBeEmpty();
        fetchedQuestions.Questions.Count.Should().BeGreaterThan(0);
        fetchedQuestions.Questions.Should().Contain(x => x.Id == created.QuestionId);
    }

    [Fact]
    public async Task CreatingTrueFalseQuestion_ReturnsTrueFalseQuestion()
    {
        var payload = QuestionDataFixture.GetTfCreateQuestionRequestRequest();

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);
        createResponse.IsSuccessStatusCode.Should().BeTrue();

        var created = await createResponse.Content.ReadFromJsonAsync<CreateQuestionCommandResponse>();
        created.Should().NotBeNull();

        var fetched = await FetchQuestions(created.QuestionSetId);
        var question = fetched.Questions.Should().ContainSingle(q => q.Id == created.QuestionId).Subject;

        question.Should().BeOfType<TfQuestionItemDto>();
        question.QuestionText.Should().Be(payload.QuestionText);
        question.Difficulty.Should().Be(payload.Difficulty);
    }

    [Fact]
    public async Task CreatingFillInBlankQuestion_ReturnsFillInBlankQuestion()
    {
        var payload = QuestionDataFixture.GetFibCreateQuestionRequestRequest();

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);
        createResponse.IsSuccessStatusCode.Should().BeTrue();

        var created = await createResponse.Content.ReadFromJsonAsync<CreateQuestionCommandResponse>();
        created.Should().NotBeNull();

        var fetched = await FetchQuestions(created.QuestionSetId);
        var question = fetched.Questions.Should().ContainSingle(q => q.Id == created.QuestionId).Subject;

        var fib = question.Should().BeOfType<FibQuestionItemDto>().Subject;
        fib.QuestionText.Should().Be(payload.QuestionText);
        fib.Difficulty.Should().Be(payload.Difficulty);
        fib.BlankSpaceIndices.Should().Be(payload.Fields.FibBlankSpaceIndices!.Value);
        fib.CaseSensitive.Should().Be(payload.Fields.FibCaseSensitive!.Value);
    }

    [Fact]
    public async Task CreatingShortAnswerQuestion_ReturnsShortAnswerQuestion()
    {
        var payload = QuestionDataFixture.GetSqCreateQuestionRequestRequest();

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);
        createResponse.IsSuccessStatusCode.Should().BeTrue();

        var created = await createResponse.Content.ReadFromJsonAsync<CreateQuestionCommandResponse>();
        created.Should().NotBeNull();

        var fetched = await FetchQuestions(created.QuestionSetId);
        var question = fetched.Questions.Should().ContainSingle(q => q.Id == created.QuestionId).Subject;

        var sq = question.Should().BeOfType<SqQuestionItemDto>().Subject;
        sq.QuestionText.Should().Be(payload.QuestionText);
        sq.Difficulty.Should().Be(payload.Difficulty);
        sq.MaxWords.Should().Be(payload.Fields.SqMaxWordLimit!.Value);
    }

    [Fact]
    public async Task CreatingMultipleQuestionsInSameSet_AccumulatesWithOrderedPositions()
    {
        var first = QuestionDataFixture.GetMcqCreateQuestionRequestRequest(877);
        var second = QuestionDataFixture.GetTfCreateQuestionRequestRequest(578);

        var firstResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, first);
        firstResponse.IsSuccessStatusCode.Should().BeTrue();

        var firstResponseObj = await firstResponse.Content.ReadFromJsonAsync<CreateQuestionCommandResponse>();
        var setId = firstResponseObj!.QuestionSetId;

        var secondResponse =
            await factory.Client.PostAsJsonAsync(QuestionUrl(setId.ToString()), second);
        secondResponse.IsSuccessStatusCode.Should().BeTrue();

        var fetched = await FetchQuestions(setId);
        fetched.Questions.Should().HaveCount(2);
        fetched.Questions.Select(q => q.Position).Should().BeEquivalentTo([1, 2]);
    }

    [Theory]
    [InlineData("XYZ")]
    [InlineData("")]
    public async Task CreatingQuestion_WithInvalidType_ReturnsBadRequest(string type)
    {
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest() with { Type = type };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Theory]
    [InlineData("Insane")]
    [InlineData("")]
    public async Task CreatingQuestion_WithInvalidDifficulty_ReturnsBadRequest(string difficulty)
    {
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest() with { Difficulty = difficulty };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingMcqQuestion_WithFewerThanTwoChoices_ReturnsBadRequest()
    {
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest();
        var invalid = payload with { Fields = payload.Fields with { McqChoices = ["Only choice"] } };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, invalid);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingMcqQuestion_WithoutCorrectChoiceIndex_ReturnsBadRequest()
    {
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest();
        var invalid = payload with { Fields = payload.Fields with { McqCorrectChoiceIndices = null } };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, invalid);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingTrueFalseQuestion_WithoutCorrectAnswer_ReturnsBadRequest()
    {
        var payload = QuestionDataFixture.GetTfCreateQuestionRequestRequest();
        var invalid = payload with { Fields = payload.Fields with { TfCorrectAnswer = null } };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, invalid);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingFillInBlankQuestion_WithoutAcceptedAnswers_ReturnsBadRequest()
    {
        var payload = QuestionDataFixture.GetFibCreateQuestionRequestRequest();
        var invalid = payload with { Fields = payload.Fields with { FibCorrectAnswers = [] } };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, invalid);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingShortAnswerQuestion_WithoutModelAnswer_ReturnsBadRequest()
    {
        var payload = QuestionDataFixture.GetSqCreateQuestionRequestRequest();
        var invalid = payload with { Fields = payload.Fields with { SqModelAnswer = "" } };

        var createResponse = await factory.Client.PostAsJsonAsync(CreateQuestionWithNewSetUrl, invalid);

        createResponse.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }

    [Fact]
    public async Task CreatingQuestion_WithoutAuthentication_ReturnsUnauthorized()
    {
        using var anonymousClient = factory.CreateClient();
        var payload = QuestionDataFixture.GetMcqCreateQuestionRequestRequest();

        var createResponse = await anonymousClient.PostAsJsonAsync(CreateQuestionWithNewSetUrl, payload);

        createResponse.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    private const string CreateQuestionWithNewSetUrl = "api/question-sets/new/questions";

    private static string QuestionUrl(string setId)
    {
        return $"api/question-sets/{setId}/questions";
    }

    private static string GetQuestionsUrl(string setId)
    {
        return $"api/question-sets/{setId}/questions";
    }

    private async Task<GetQuestionsResponse> FetchQuestions(Guid setId)
    {
        var getResponse = await factory.Client.GetAsync(GetQuestionsUrl(setId.ToString()));
        getResponse.IsSuccessStatusCode.Should().BeTrue();

        var fetched = await getResponse.Content.ReadFromJsonAsync<GetQuestionsResponse>();
        fetched.Should().NotBeNull();
        return fetched;
    }
}