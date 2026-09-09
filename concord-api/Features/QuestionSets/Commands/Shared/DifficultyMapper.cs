using concord_api.Features.QuestionSets.Enums;

namespace concord_api.Features.QuestionSets.Commands.Shared;

public static class DifficultyMapper
{
    public static Difficulty Parse(string type)
    {
        return type switch
        {
            "Hard" => Difficulty.Hard,
            "Medium" => Difficulty.Medium,
            "Easy" => Difficulty.Easy,
            _ => throw new InvalidOperationException(
                $"Unknown difficulty '{type}' reached the mapper, validator should have caught this")
        };
    }
}