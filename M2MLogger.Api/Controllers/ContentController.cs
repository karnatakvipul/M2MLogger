using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using M2MLogger.Api.Data;
using System.Threading.Tasks;

namespace M2MLogger.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ContentController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("products")]
        public async Task<IActionResult> GetProducts()
        {
            var products = await _context.Products.ToListAsync();
            return Ok(products);
        }

        [HttpGet("testimonials")]
        public async Task<IActionResult> GetTestimonials()
        {
            var testimonials = await _context.Testimonials.ToListAsync();
            return Ok(testimonials);
        }
    }
}