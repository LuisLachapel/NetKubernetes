using Microsoft.AspNetCore.Mvc;
using NetKubernetes.Data.Users;
using NetKubernetes.Dtos.Users;
using Microsoft.AspNetCore.Authorization;

namespace NetKubernetes.Controllers;
[Route("api/[controller]")]
[ApiController]
public class UserController: ControllerBase
{
    private readonly IUserRepository _userRepository;
     public UserController(IUserRepository userRepository)
     {
        _userRepository = userRepository;
     }

     [AllowAnonymous]
     [HttpPost("login")]
    public async Task<ActionResult<UserResponse>> Login([FromBody] UserLogin request)
    {
        return await _userRepository.Login(request);
    }

    [AllowAnonymous]
     [HttpPost("register")]
    public async Task<ActionResult<UserResponse>> Register([FromBody] UserRegistration request)
    {
        return await _userRepository.Register(request);
    }

    
    [HttpGet]
    public async Task<ActionResult<UserResponse>> GetUser()
    {
        return await _userRepository.GetUser();
    }


}