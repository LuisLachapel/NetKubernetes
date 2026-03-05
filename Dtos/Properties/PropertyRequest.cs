namespace NetKubernetes.Dtos.Properties;

public class PropertyRequest
{
    public string Name {get; set;} = string.Empty;
    public string? Address { get; set; }
    public decimal Price {get; set;}
    public string? Picture {get; set;}
}