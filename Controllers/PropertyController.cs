using System.Net;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NetKubernetes.Data.Properties;
using NetKubernetes.Dtos.Properties;
using NetKubernetes.Middleware;
using NetKubernetes.Models;

namespace NetKubernetes.Controllers;


[Route("api/[controller]")]
[ApiController]
public class PropertyController: ControllerBase
{
    private readonly IPropertyRepository _repository;
    private readonly IMapper _mapper;
    public PropertyController(IPropertyRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    [HttpGet]
    public ActionResult<IEnumerable<PropertyResponse>> GetAll()
    {
        var property = _repository.GetAllProperties();
        return Ok(_mapper.Map<IEnumerable<PropertyResponse>>(property));
    }

    [HttpGet("get-by-id/{id}")]
    public ActionResult<PropertyResponse> GetById(int id)
    {
        var property = _repository.GetPropertyById(id);
        if(property is null)
        {
            throw new MiddlewareException(HttpStatusCode.NotFound,
            new {message = $"Property not found, {id}"});
        }
        return Ok(_mapper.Map<PropertyResponse>(property));
    }

    [HttpPost]
    public ActionResult<PropertyResponse> Insert([FromBody] PropertyRequest request)
    {
        var model = _mapper.Map<Property>(request);
        _repository.CreateProperty(model);
        _repository.SaveChanges();

        var response = _mapper.Map<PropertyResponse>(model);
        return CreatedAtRoute(nameof(GetById), new {response.Id},response);
    }

    [HttpDelete("{id}")]
    public ActionResult Delete(int id)
    {
        _repository.DeleteProperty(id);
        _repository.SaveChanges();
        return Ok();
    }
}