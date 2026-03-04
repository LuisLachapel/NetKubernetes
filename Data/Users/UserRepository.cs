using Microsoft.AspNetCore.Identity;
using NetKubernetes.Dtos.Users;
using NetKubernetes.Models;
using NetKubernetes.Token;

namespace NetKubernetes.Data.Users;

public class UserRepository : IUserRepository
{
    private readonly UserManager<User> _userManager;
    private readonly SignInManager<User> _signInManager;
    private readonly IUserSession _userSession;
    private readonly IJwtGenerator _jwtGenerator;
    private readonly AppDbContext _context;

    public UserRepository(UserManager<User> userManager, SignInManager<User> signInManager,
    IUserSession userSession, IJwtGenerator jwtGenerator, AppDbContext context)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _userSession = userSession;
        _jwtGenerator = jwtGenerator;
        _context = context;
    }

    private UserResponse TransformerUserToDto(User user)
    {
        return new UserResponse
        {
            Id = user.Id,
            Name = user.Name,
            LastName = user.LastName,
            UserName = user.UserName,
            Email = user.Email,
            Phone = user.Phone,
            Token = _jwtGenerator.CreateToken(user)

        };
    }

    public async Task<UserResponse> GetUser()
    {
        var userName = _userSession.GetUserSession();
        var user = await _userManager.FindByNameAsync(userName);
        if (user is null)
            throw new UnauthorizedAccessException("User not found.");
        var response = TransformerUserToDto(user);
        return response;
    }

    public async Task<UserResponse> Login(UserLogin request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if(user is null)
            throw new UnauthorizedAccessException("User not found.");
        await _signInManager.CheckPasswordSignInAsync(user,request.Password,false);
        return TransformerUserToDto(user);

    }

    public async Task<UserResponse> Register(UserRegistration request)
    {
        var user = new User
        {
            Name = request.Name,
            LastName = request.LastName,
            UserName = request.UserName,
            Email = request.Email,
            Phone = request.Phone
        };
        await _userManager.CreateAsync(user,request.Password);
        return TransformerUserToDto(user);
    }
}