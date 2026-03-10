using System.Net;
using Microsoft.AspNetCore.Identity;
using NetKubernetes.Middleware;
using NetKubernetes.Models;
using NetKubernetes.Token;

namespace NetKubernetes.Data.Properties;

public class PropertyRepository : IPropertyRepository
{
    private readonly AppDbContext _context;
    private readonly IUserSession _userSession;
    private readonly UserManager<User> _userManager;

    public PropertyRepository(AppDbContext context, IUserSession userSession, UserManager<User> userManager)
    {
        _context = context;
        _userSession = userSession;
        _userManager = userManager;
    }
    public async Task CreateProperty(Property property)
    {
        var userName = _userSession.GetUserSession();

        var user = await _userManager.FindByNameAsync(userName);

        if (user is null)
            throw new MiddlewareException(HttpStatusCode.Unauthorized, new {message = "User not found."});
        
        if(property is null)
        {
            throw new MiddlewareException(HttpStatusCode.BadRequest, 
            new {message = "the property details are incorrect"});
        }
        
        property.CreateDate = DateTime.Now;
        property.UserId = Guid.Parse(user.Id);
        _context.Add(property);

    }

    public void DeleteProperty(int id)
    {
       var property = _context.Properties.FirstOrDefault(x => x.Id == id);
        if(property is null)
        {
            throw new MiddlewareException(HttpStatusCode.BadRequest, 
            new {message = "the property not found"});
        }
       _context.Properties.Remove(property);
    }

    public IEnumerable<Property> GetAllProperties()
    {
        return _context.Properties.ToList();
    }

    public Property? GetPropertyById(int id)
    {
        return _context.Properties.FirstOrDefault(x => x.Id == id);
    }

    public bool SaveChanges()
    {
        return (_context.SaveChanges() >= 0);
    }
}