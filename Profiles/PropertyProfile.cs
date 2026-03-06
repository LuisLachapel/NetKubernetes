using AutoMapper;
using NetKubernetes.Dtos.Properties;
using NetKubernetes.Models;
namespace NetKubernetes.Profiles;

public class PropertyProfile: Profile
{
    public PropertyProfile()
    {
        CreateMap<PropertyRequest, Property>();
        CreateMap<Property, PropertyResponse>();

    }
}