namespace NetKubernetes.Dtos.Properties;


public class PropertyResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Address { get; set; }
    public decimal Price { get; set; }
     public string? Picture { get; set; }
     public DateTime? CreateDate { get; set; }



}