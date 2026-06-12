using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace M2MLogger.Api.Models
{
    public class Product
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();
        public string BadgeText { get; set; } = string.Empty;
        public string BadgeClass { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Subtitle { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string SkuCode { get; set; } = string.Empty; // Used to match the SVG on frontend
        public List<string> Specs { get; set; } = new List<string>(); // PostgreSQL supports string arrays
    }
}