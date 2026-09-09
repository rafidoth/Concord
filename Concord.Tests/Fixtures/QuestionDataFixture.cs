using Bogus;

namespace Concord.Tests.Fixtures;

public static class QuestionDataFixture
{
    private const int DefaultSeed = 12345;
    private static readonly string[] Difficulties = { "Easy", "Medium", "Hard" };

    public static CreateQuestionRequest GetMcqCreateQuestionRequestRequest(int seed = DefaultSeed)
    {
        var faker = new Faker<CreateQuestionRequest>()
            .UseSeed(seed)
            .CustomInstantiator(f =>
            {
                var options = new List<string>
                {
                    f.Address.Country(),
                    f.Address.Country(),
                    f.Address.Country(),
                    f.Address.Country()
                }.Distinct().ToList();

                // Pad back to 4 in the rare case Distinct() drops a duplicate
                while (options.Count < 4)
                    options.Add(f.Address.Country());

                var correctIndex = f.Random.Int(0, options.Count - 1);

                var mcqFields = new QuestionFields(
                    options,
                    correctIndex,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null
                );

                return new CreateQuestionRequest(
                    "MCQ",
                    f.Lorem.Sentence(6, 4).TrimEnd('.') + "?",
                    f.PickRandom(Difficulties),
                    f.Lorem.Sentence(8),
                    mcqFields
                );
            });

        return faker.Generate();
    }

    public static CreateQuestionRequest GetTfCreateQuestionRequestRequest(int seed = DefaultSeed)
    {
        var faker = new Faker<CreateQuestionRequest>()
            .UseSeed(seed)
            .CustomInstantiator(f =>
            {
                var tfFields = new QuestionFields(
                    null,
                    null,
                    f.Random.Bool(),
                    null,
                    null,
                    null,
                    null,
                    null
                );

                return new CreateQuestionRequest(
                    "TF",
                    f.Lorem.Sentence(6, 4).TrimEnd('.') + "?",
                    f.PickRandom(Difficulties),
                    f.Lorem.Sentence(8),
                    tfFields
                );
            });

        return faker.Generate();
    }

    public static CreateQuestionRequest GetFibCreateQuestionRequestRequest(int seed = DefaultSeed)
    {
        var faker = new Faker<CreateQuestionRequest>()
            .UseSeed(seed)
            .CustomInstantiator(f =>
            {
                var fibFields = new QuestionFields(
                    null,
                    null,
                    null,
                    f.Lorem.Words(2).ToList(),
                    f.Random.Bool(),
                    f.Random.Int(1, 3),
                    null,
                    null
                );

                return new CreateQuestionRequest(
                    "FIB",
                    f.Lorem.Sentence(6, 4).TrimEnd('.') + "?",
                    f.PickRandom(Difficulties),
                    f.Lorem.Sentence(8),
                    fibFields
                );
            });

        return faker.Generate();
    }

    public static CreateQuestionRequest GetSqCreateQuestionRequestRequest(int seed = DefaultSeed)
    {
        var faker = new Faker<CreateQuestionRequest>()
            .UseSeed(seed)
            .CustomInstantiator(f =>
            {
                var sqFields = new QuestionFields(
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    f.Lorem.Sentence(5),
                    f.Random.Int(10, 50)
                );

                return new CreateQuestionRequest(
                    "SQ",
                    f.Lorem.Sentence(6, 4).TrimEnd('.') + "?",
                    f.PickRandom(Difficulties),
                    f.Lorem.Sentence(8),
                    sqFields
                );
            });

        return faker.Generate();
    }
}