namespace concord_api.Entities;

public class Attempt
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string SetId { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime? SubmittedAt { get; set; }

    public QuestionSet QuestionSet { get; set; } = null!;
    public List<Response> Responses { get; set; } = new();
}