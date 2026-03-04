namespace NetKubernetes.Dtos.Users;

public class UserResponse
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string? UserName { get; set; } = string.Empty;
    public string? Email { get; set; } 
    public string? Phone { get; set; } 
    public string? Token { get; set; } 

}