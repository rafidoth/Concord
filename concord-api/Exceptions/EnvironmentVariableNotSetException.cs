namespace concord_api.Exceptions;

public class EnvironmentVariableNotSetException(string msg) : BaseException(msg)
{
}