using Microsoft.AspNetCore.Identity;
using NetKubernetes.Models;
using DotNetEnv;

namespace NetKubernetes.Data;

public class LoadDatabase
{

    public static async Task InsertData(AppDbContext Context, UserManager<User> userManager)
    {
        Env.Load();
        if (!userManager.Users.Any())
        {
            var user = new User
            {
                Name = "Peter",
                LastName = "Parker",
                Email = "Peter@gmail.com",
                UserName = "PeterParker",
                Phone = "159753"
            };
            string? password = Environment.GetEnvironmentVariable("USER_PASSWORD");

            if (string.IsNullOrEmpty(password))
            {
                throw new Exception("USER_PASSWORD environment variable is not set.");
            }

            await userManager.CreateAsync(user, password);

            if (!Context.Properties.Any())
            {
                Context.Properties.AddRange(
                    new Property
                    {
                        Name = "Casa de campo",
                        Address = "Avenida siempre viva",
                        Price = 4500M,
                        CreateDate = DateTime.Now
                    },
                    new Property
                    {
                        Name = "Casa de Vieja",
                        Address = "Avenida nunca muerta",
                        Price = 2500M,
                        CreateDate = DateTime.Now
                    }
                );
            }

            Context.SaveChanges();



        }
    }
}