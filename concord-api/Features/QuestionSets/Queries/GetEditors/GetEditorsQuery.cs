using concord_api.Features.QuestionSets.Dtos;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetEditors;

public record GetEditorsQuery(string SetId) : IRequest<IEnumerable<EditorDto>>;
