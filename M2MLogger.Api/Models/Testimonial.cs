using System;
using System.ComponentModel.DataAnnotations;

namespace M2MLogger.Api.Models
{
    public class Testimonial
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();
        public int Rating { get; set; } = 5;
        public string Quote { get; set; } = string.Empty;
        public string AuthorInitials { get; set; } = string.Empty;
        public string AuthorName { get; set; } = string.Empty;
        public string AuthorRole { get; set; } = string.Empty;
    }
}