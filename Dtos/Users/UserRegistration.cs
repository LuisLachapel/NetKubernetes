namespace NetKubernetes.Dtos.Users;

public class UserRegistration
{
    public string Name { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string UserName { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string? Email { get; set; } 
    public string? Phone { get; set; } 

}