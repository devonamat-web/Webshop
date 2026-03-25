using Microsoft.AspNetCore.Mvc;
using Webshop.Api.Models;

namespace Webshop.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    // Seed data — replace with a database later
    private static readonly List<Product> Products =
    [
        new() { Id = 1, Name = "Wireless Headphones", Description = "Premium sound with 30hr battery life.", Price = 89.99m, Category = "Electronics", ImageUrl = "https://placehold.co/400x300?text=Headphones", Stock = 12 },
        new() { Id = 2, Name = "Mechanical Keyboard", Description = "Tactile switches, RGB backlight.", Price = 129.99m, Category = "Electronics", ImageUrl = "https://placehold.co/400x300?text=Keyboard", Stock = 7 },
        new() { Id = 3, Name = "Desk Lamp", Description = "Adjustable LED lamp with USB-C charging.", Price = 34.99m, Category = "Home", ImageUrl = "https://placehold.co/400x300?text=Lamp", Stock = 20 },
        new() { Id = 4, Name = "Coffee Mug", Description = "Double-walled insulated 350ml mug.", Price = 19.99m, Category = "Kitchen", ImageUrl = "https://placehold.co/400x300?text=Mug", Stock = 50 },
        new() { Id = 5, Name = "Notebook", Description = "A5 dot-grid, 160 pages.", Price = 12.99m, Category = "Stationery", ImageUrl = "https://placehold.co/400x300?text=Notebook", Stock = 35 },
        new() { Id = 6, Name = "Running Shoes", Description = "Lightweight with cushioned sole.", Price = 74.99m, Category = "Sports", ImageUrl = "https://placehold.co/400x300?text=Shoes", Stock = 9 },
    ];

    // GET /api/products
    [HttpGet]
    public ActionResult<List<Product>> GetAll([FromQuery] string? category) =>
        Ok(category == null ? Products : Products.Where(p => p.Category == category).ToList());

    // GET /api/products/{id}
    [HttpGet("{id:int}")]
    public ActionResult<Product> GetById(int id)
    {
        var product = Products.FirstOrDefault(p => p.Id == id);
        return product is null ? NotFound() : Ok(product);
    }
}
