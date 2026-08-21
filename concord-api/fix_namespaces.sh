#!/bin/bash
sed -i 's/namespace concord_api.Features.QuestionSets.Models;/namespace concord_api.Features.QuestionSets.Domain.Models;/g' Features/QuestionSets/Domain/Models/*.cs
sed -i 's/using concord_api.Features.QuestionSets.Domain.Models.Questions;//g' Features/QuestionSets/Domain/Evaluators/*.cs
sed -i 's/using concord_api.Features.QuestionSets.Domain.Models.Submissions;//g' Features/QuestionSets/Domain/Evaluators/*.cs
sed -i 's/using concord_api.Domain.Models.Questions;/using concord_api.Features.QuestionSets.Domain.Models;/g' Entities/*.cs
sed -i 's/using concord_api.Domain.Models.Submissions;/using concord_api.Features.QuestionSets.Domain.Models;/g' Entities/*.cs
