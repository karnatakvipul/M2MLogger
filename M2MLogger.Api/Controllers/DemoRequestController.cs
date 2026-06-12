using Microsoft.AspNetCore.Mvc;
using M2MLogger.Api.Data;
using M2MLogger.Api.Models;
using M2MLogger.Api.DTOs;
using System.Threading.Tasks;

namespace M2MLogger.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DemoRequestController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DemoRequestController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SubmitDemoRequest([FromBody] CreateDemoRequestDto requestDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var demoRequest = new DemoRequest
            {
                FirstName = requestDto.FirstName,
                LastName = requestDto.LastName,
                Email = requestDto.Email,
                Phone = requestDto.Phone,
                Company = requestDto.Company,
                Industry = requestDto.Industry,
                DeviceCount = requestDto.DeviceCount
            };

            _context.DemoRequests.Add(demoRequest);
            await _context.SaveChangesAsync();

            return StatusCode(201, new { message = "Demo request successfully submitted." });
        }
    }
}
