using System.ComponentModel.DataAnnotations;

namespace M2MLogger.Api.DTOs
{
    public class CreateDemoRequestDto
    {
        [Required(ErrorMessage = "First name is required.")]
        [StringLength(100, MinimumLength = 2)]
        public string FirstName { get; set; }

        [Required(ErrorMessage = "Last name is required.")]
        [StringLength(100, MinimumLength = 2)]
        public string LastName { get; set; }

        [Required(ErrorMessage = "Email address is required.")]
        [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
        [StringLength(150)]
        public string Email { get; set; }

        [Phone(ErrorMessage = "Please enter a valid phone number.")]
        [StringLength(25)]
        public string? Phone { get; set; }

        [Required(ErrorMessage = "Company name is required.")]
        [StringLength(200)]
        public string Company { get; set; }

        [Required(ErrorMessage = "Please select an industry.")]
        public string Industry { get; set; }

        [Required(ErrorMessage = "Please select a device count.")]
        public string DeviceCount { get; set; }
    }
}
