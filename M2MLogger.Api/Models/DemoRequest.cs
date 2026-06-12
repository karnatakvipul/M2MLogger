using System;
using System.ComponentModel.DataAnnotations;

namespace M2MLogger.Api.Models
{
    public class DemoRequest
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();
        
        [Required]
        [MaxLength(100)]
        public string FirstName { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(100)]
        public string LastName { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(200)]
        public string Company { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(100)]
        public string Industry { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(50)]
        public string DeviceCount { get; set; } = string.Empty;

        [Required]
        [MaxLength(150)]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [MaxLength(25)]
        public string? Phone { get; set; }

        public DateTime SubmittedAtUtc { get; set; } = DateTime.UtcNow;
    }
}