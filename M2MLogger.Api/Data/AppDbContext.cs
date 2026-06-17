using Microsoft.EntityFrameworkCore;
using M2MLogger.Api.Models;
using System;
using System.Collections.Generic;

namespace M2MLogger.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<DemoRequest> DemoRequests { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Testimonial> Testimonials { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed Static Products (Fixed GUIDs)
            modelBuilder.Entity<Product>().HasData(
                new Product 
                { 
                    Id = new Guid("a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"), 
                    BadgeText = "LogPRO®", 
                    BadgeClass = "hw-badge-black", 
                    Name = "LogPRO® Series", 
                    Subtitle = "Enterprise Gateway Platform", 
                    Description = "High-performance cellular gateway with quad-core processing, 4G LTE Cat-12, and multi-protocol translation. Designed for large-scale SCADA and DCS integration.", 
                    SkuCode = "LOGPRO", 
                    Specs = new List<string> { "Modbus / OPC-UA / MQTT / DNP3", "−40°C to +75°C operating range", "Plug-n-Play zero-touch provisioning", "IECEx / ATEX Zone 2 certified" } 
                },
                new Product 
                { 
                    Id = new Guid("b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"), 
                    BadgeText = "EZLink®", 
                    BadgeClass = "hw-badge-orange", 
                    Name = "EZLink® Series", 
                    Subtitle = "Compact Edge Logger", 
                    Description = "Compact, cost-effective data logger for rapid deployment. Ideal for distributed monitoring across multiple sites with minimal installation overhead.", 
                    SkuCode = "EZLINK", 
                    Specs = new List<string> { "4G LTE / Wi-Fi / Ethernet", "16 analog + 8 digital I/O", "Plug-n-Play auto-configuration", "IP67 weatherproof enclosure" } 
                },
                new Product 
                { 
                    Id = new Guid("c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f"), 
                    BadgeText = "LogPro®", 
                    BadgeClass = "hw-badge-black", 
                    Name = "HydroMet", 
                    Subtitle = "IoT Edge Gateway & Data-logger", 
                    Description = "The LogPRO® HydroMET is a data-recorder & communication device for unattended acquisition of remote meteorological data. The datalogger has a high maintainability feature to reduce the down-time of AWS. The datalogger has easy adaptability for new types of meteorological sensors. The maintainability is achieved by using the concept of modularity, hot swappable plug & play concept in hardware design. The LogPRO® HydroMET can be used in remote areas where regular maintenance and inspection of the instrument is difficult.",
                    SkuCode = "RTUX", 
                    Specs = new List<string> { "Solar + battery power management", "Satellite / LTE dual-mode comms", "Plug-n-Play field deployment", "5+ year battery life (low-power)" } 
                }
            );

            // Seed Static Testimonials (Fixed GUIDs)
            modelBuilder.Entity<Testimonial>().HasData(
                new Testimonial 
                { 
                    Id = new Guid("d4e5f6a7-b8c9-0d1e-2f3a-4b5c6d7e8f9a"), 
                    Rating = 5, 
                    Quote = "M2MLogger reduced our unplanned downtime by 67% in the first year. The predictive maintenance alerts are game-changing for our compressor stations.", 
                    AuthorInitials = "JH", 
                    AuthorName = "James Harrington", 
                    AuthorRole = "VP Operations, EnergyCo International" 
                },
                new Testimonial 
                { 
                    Id = new Guid("e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b"), 
                    Rating = 5, 
                    Quote = "We are working with M2M Loggers for around 6 years now, and every step of the way they have developed and provided IoT solutions to meet our Real Time Data Transmission requirement.", 
                    AuthorInitials = "PS", 
                    AuthorName = "PRITESH M.SHAH", 
                    AuthorRole = "chairman,Prima Group." 
                },
                new Testimonial 
                { 
                    Id = new Guid("f6a7b8c9-d0e1-2f3a-4b5c-6d7e8f9a0b1c"), 
                    Rating = 5, 
                    Quote = "99.97% uptime over 18 months across 340 remote RTUs. The hardware is built for real industrial environments — not office conditions.", 
                    AuthorInitials = "MW", 
                    AuthorName = "Marcus Webb", 
                    AuthorRole = "Chief Engineer, Atlantic Water Authority" 
                }
            );
        }
    }
}
