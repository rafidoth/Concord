using concord_api.Features.QuestionSets.Dtos;
using concord_api.Features.QuestionSets.Mock;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetEditors;

public class GetEditorsHandler : IRequestHandler<GetEditorsQuery, IEnumerable<EditorDto>>
{
    public Task<IEnumerable<EditorDto>> Handle(GetEditorsQuery request, CancellationToken cancellationToken)
    {
        var editors = QuestionSetsMockData.SetEditors.TryGetValue(request.SetId, out var setEditors)
            ? setEditors
            : [];
        return Task.FromResult<IEnumerable<EditorDto>>(editors);
    }
}
