namespace concord_api.Exceptions;

public class MissingFieldException(string missingField, string purposeObject)
    : BaseException($"{missingField} is required for {purposeObject}")
{
}