using Microsoft.AspNetCore.Identity;

namespace NetKubernetes.Models;

public class User: IdentityUser
{
    public string Name { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public string? Phone { get; set; }
}