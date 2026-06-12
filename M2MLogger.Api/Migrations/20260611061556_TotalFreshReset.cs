using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace M2MLogger.Api.Migrations
{
    /// <inheritdoc />
    public partial class TotalFreshReset : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DemoRequests",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    FirstName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    LastName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Company = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Industry = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    DeviceCount = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    SubmittedAtUtc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DemoRequests", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    BadgeText = table.Column<string>(type: "text", nullable: false),
                    BadgeClass = table.Column<string>(type: "text", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false),
                    Subtitle = table.Column<string>(type: "text", nullable: false),
                    Description = table.Column<string>(type: "text", nullable: false),
                    SkuCode = table.Column<string>(type: "text", nullable: false),
                    Specs = table.Column<List<string>>(type: "text[]", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Testimonials",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Rating = table.Column<int>(type: "integer", nullable: false),
                    Quote = table.Column<string>(type: "text", nullable: false),
                    AuthorInitials = table.Column<string>(type: "text", nullable: false),
                    AuthorName = table.Column<string>(type: "text", nullable: false),
                    AuthorRole = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Testimonials", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "BadgeClass", "BadgeText", "Description", "Name", "SkuCode", "Specs", "Subtitle" },
                values: new object[,]
                {
                    { new Guid("a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"), "hw-badge-black", "LogPRO®", "High-performance cellular gateway with quad-core processing, 4G LTE Cat-12, and multi-protocol translation. Designed for large-scale SCADA and DCS integration.", "LogPRO® Series", "LOGPRO", new List<string> { "Modbus / OPC-UA / MQTT / DNP3", "−40°C to +75°C operating range", "Plug-n-Play zero-touch provisioning", "IECEx / ATEX Zone 2 certified" }, "Enterprise Gateway Platform" },
                    { new Guid("b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"), "hw-badge-orange", "EZLink®", "Compact, cost-effective data logger for rapid deployment. Ideal for distributed monitoring across multiple sites with minimal installation overhead.", "EZLink® Series", "EZLINK", new List<string> { "4G LTE / Wi-Fi / Ethernet", "16 analog + 8 digital I/O", "Plug-n-Play auto-configuration", "IP67 weatherproof enclosure" }, "Compact Edge Logger" },
                    { new Guid("c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f"), "hw-badge-black", "RTU-X®", "Solar-powered remote terminal unit for off-grid deployments. Integrated battery management and ultra-low power modes for multi-year autonomous operation.", "RTU-X® Series", "RTUX", new List<string> { "Solar + battery power management", "Satellite / LTE dual-mode comms", "Plug-n-Play field deployment", "5+ year battery life (low-power)" }, "Solar-Ready Remote Terminal" }
                });

            migrationBuilder.InsertData(
                table: "Testimonials",
                columns: new[] { "Id", "AuthorInitials", "AuthorName", "AuthorRole", "Quote", "Rating" },
                values: new object[,]
                {
                    { new Guid("d4e5f6a7-b8c9-0d1e-2f3a-4b5c6d7e8f9a"), "JH", "James Harrington", "VP Operations, EnergyCo International", "M2MLogger reduced our unplanned downtime by 67% in the first year. The predictive maintenance alerts are game-changing for our compressor stations.", 5 },
                    { new Guid("e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b"), "SC", "Sarah Chen", "Head of Digital Transformation, Nexus Manufacturing", "The multi-protocol support was the deciding factor. We had 14 different legacy systems and M2MLogger connected them all without a single custom integration.", 5 },
                    { new Guid("f6a7b8c9-d0e1-2f3a-4b5c-6d7e8f9a0b1c"), "MW", "Marcus Webb", "Chief Engineer, Atlantic Water Authority", "99.97% uptime over 18 months across 340 remote RTUs. The hardware is built for real industrial environments — not office conditions.", 5 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DemoRequests");

            migrationBuilder.DropTable(
                name: "Products");

            migrationBuilder.DropTable(
                name: "Testimonials");
        }
    }
}
