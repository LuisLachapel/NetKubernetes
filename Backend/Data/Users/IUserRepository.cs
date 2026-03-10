using NetKubernetes.Dtos.Users;

namespace NetKubernetes.Data.Users;

public interface IUserRepository
{
    Task<UserResponse> GetUser();
    Task<UserResponse> Login(UserLogin request);
    Task<UserResponse> Register(UserRegistration request);
}