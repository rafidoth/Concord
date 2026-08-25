using concord_api.Features.QuestionSets.Dtos;

namespace concord_api.Features.QuestionSets.Mock;

public static class QuestionSetsMockData
{
    public static readonly List<QuestionSetListItemDto> QuestionSets =
    [
        new("1", "React Fundamentals", new AuthorDto("Jane", "Doe", "https://i.pravatar.cc/150?u=jane"), "Public", "2023-10-12T10:00:00Z"),
        new("2", "Advanced C# Concepts", new AuthorDto("John", "Smith", "https://i.pravatar.cc/150?u=john"), "Public", "2023-10-14T14:30:00Z"),
        new("3", "System Design Interview Prep", new AuthorDto("Alice", "Johnson", "https://i.pravatar.cc/150?u=alice"), "Private", "2023-11-01T09:15:00Z"),
        new("4", "Next.js App Router Masterclass", new AuthorDto("Bob", "Lee", "https://i.pravatar.cc/150?u=bob"), "Public", "2023-11-15T16:45:00Z"),
        new("5", "Data Structures & Algorithms", new AuthorDto("Jane", "Doe", "https://i.pravatar.cc/150?u=jane"), "Private", "2023-11-20T11:20:00Z"),
        new("6", "TypeScript Deep Dive", new AuthorDto("Carol", "Nguyen", "https://i.pravatar.cc/150?u=carol"), "Public", "2023-12-02T08:10:00Z"),
        new("7", "SQL Performance Tuning", new AuthorDto("David", "Kim", "https://i.pravatar.cc/150?u=david"), "Unlisted", "2023-12-18T13:05:00Z"),
        new("8", "Docker & Kubernetes Basics", new AuthorDto("Emma", "Garcia", "https://i.pravatar.cc/150?u=emma"), "Public", "2024-01-09T17:40:00Z"),
        new("9", "REST API Design Patterns", new AuthorDto("Frank", "Muller", "https://i.pravatar.cc/150?u=frank"), "Public", "2024-02-11T09:25:00Z"),
        new("10", "GraphQL In Production", new AuthorDto("Grace", "Okafor", "https://i.pravatar.cc/150?u=grace"), "Unlisted", "2024-03-05T15:55:00Z"),
        new("11", "AWS Serverless Architectures", new AuthorDto("Henry", "Patel", "https://i.pravatar.cc/150?u=henry"), "Public", "2024-04-19T10:30:00Z"),
        new("12", "Testing React Applications", new AuthorDto("Isabella", "Rossi", "https://i.pravatar.cc/150?u=isabella"), "Private", "2024-05-23T12:15:00Z"),
        new("13", "Microservices Communication", new AuthorDto("Jack", "Chen", "https://i.pravatar.cc/150?u=jack"), "Public", "2024-06-30T18:00:00Z"),
        new("14", "Security Essentials for Developers", new AuthorDto("Katie", "Brown", "https://i.pravatar.cc/150?u=katie"), "Unlisted", "2024-08-07T07:45:00Z"),
        new("15", "CSS Grid & Flexbox Mastery", new AuthorDto("Liam", "Wilson", "https://i.pravatar.cc/150?u=liam"), "Public", "2024-09-14T14:20:00Z"),
        new("16", "Go Concurrency Patterns", new AuthorDto("Mia", "Santos", "https://i.pravatar.cc/150?u=mia"), "Private", "2025-01-21T09:10:00Z"),
        new("17", "Machine Learning Fundamentals", new AuthorDto("Noah", "Ivanov", "https://i.pravatar.cc/150?u=noah"), "Public", "2025-03-17T16:35:00Z"),
        new("18", "Refactoring Legacy Code", new AuthorDto("Olivia", "Martins", "https://i.pravatar.cc/150?u=olivia"), "Public", "2025-06-05T11:50:00Z"),
    ];

    public static readonly List<QuestionDto> Questions =
    [
        new McqQuestionDto("q1", 1, "Which of the following is a Hook in React?", "Easy", ["useState", "useComponent", "useClass", "useRender"], 0),
        new McqQuestionDto("q2", 2, "What does CSS stand for?", "Easy", ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], 1),
        new TfQuestionDto("q3", 3, "React components must always return a single root JSX element.", "Medium", true),
        new TfQuestionDto("q4", 4, "Next.js App Router only supports Server Components.", "Medium", false),
        new FibQuestionDto("q5", 5, "To declare a state variable in React, you use the ___ hook.", "Easy", 10, ["useState"]),
        new FibQuestionDto("q6", 6, "The primary language used to style web pages is ___.", "Easy", 9, ["CSS"]),
        new SqQuestionDto("q7", 7, "Explain the difference between props and state in React.", "Hard", "Props are passed to components from above and are immutable. State is managed within the component and can change over time.", 100),
        new SqQuestionDto("q8", 8, "Describe the concept of 'Hydration' in Next.js.", "Hard", "Hydration is the process where React attaches event listeners to the pre-rendered HTML sent from the server, making it fully interactive on the client side.", 150),
        new McqQuestionDto("q9", 9, "Which HTTP method is typically used to create a new resource?", "Medium", ["GET", "PUT", "POST", "DELETE"], 2),
        new FibQuestionDto("q10", 10, "The ___ pattern separates read and write operations, commonly used in CQRS.", "Hard", 1, ["CQRS"]),
    ];

    public static readonly Dictionary<string, List<EditorDto>> SetEditors = new(StringComparer.OrdinalIgnoreCase)
    {
        ["1"] =
        [
            new("u2", "Alice", "Johnson", "alice.johnson@example.com", "https://i.pravatar.cc/150?u=alice"),
            new("u3", "Bob", "Lee", "bob.lee@example.com", "https://i.pravatar.cc/150?u=bob"),
        ],
    };
}
