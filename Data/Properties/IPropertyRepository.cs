using NetKubernetes.Models;

namespace NetKubernetes.Data.Properties;

public interface IPropertyRepository
{
    bool SaveChanges();
    void DeleteProperty(int id);
    IEnumerable<Property> GetAllProperties();
    Property? GetPropertyById(int id);
    Task CreateProperty(Property property);

}
