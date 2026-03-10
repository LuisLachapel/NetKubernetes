using System.Net;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using NetKubernetes.Dtos.Users;
using NetKubernetes.Middleware;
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
            throw new MiddlewareException(HttpStatusCode.Unauthorized,new {message = "The User associated with the token does not found"});
        var response = TransformerUserToDto(user);
        return response;
    }

    public async Task<UserResponse> Login(UserLogin request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if(user is null)
            throw new  MiddlewareException(HttpStatusCode.Unauthorized,new {message = "The User's email does not found"});
        
        var result = await _signInManager.CheckPasswordSignInAsync(user,request.Password,false);
        if (result.Succeeded)
        {
            return TransformerUserToDto(user);
        }

        throw new MiddlewareException(HttpStatusCode.Unauthorized,new {
            message = "the credentials are incorrect"});
        

    }

    public async Task<UserResponse> Register(UserRegistration request)
    {
        var emailExists = await _context.Users.AnyAsync(x => x.Email == request.Email);
        if (emailExists)
        {
            throw new MiddlewareException(HttpStatusCode.BadRequest,
            new {message = "The email has already been registered"});
        }

        var userNameExists = await _context.Users.AnyAsync(x => x.UserName == request.UserName);
        if (userNameExists)
        {
            throw new MiddlewareException(HttpStatusCode.BadRequest,
            new {message = "The username has already been registered"});
        }
        var user = new User
        {
            Name = request.Name,
            LastName = request.LastName,
            UserName = request.UserName,
            Email = request.Email,
            Phone = request.Phone
        };
        var result = await _userManager.CreateAsync(user,request.Password);
        if (result.Succeeded)
        {
            return TransformerUserToDto(user);
        }
        throw new Exception("the user could no be registered");
    }
}