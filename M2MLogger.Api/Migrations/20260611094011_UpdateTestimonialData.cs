using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace M2MLogger.Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateTestimonialData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"),
                column: "Specs",
                value: new List<string> { "Modbus / OPC-UA / MQTT / DNP3", "−40°C to +75°C operating range", "Plug-n-Play zero-touch provisioning", "IECEx / ATEX Zone 2 certified" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"),
                column: "Specs",
                value: new List<string> { "4G LTE / Wi-Fi / Ethernet", "16 analog + 8 digital I/O", "Plug-n-Play auto-configuration", "IP67 weatherproof enclosure" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f"),
                column: "Specs",
                value: new List<string> { "Solar + battery power management", "Satellite / LTE dual-mode comms", "Plug-n-Play field deployment", "5+ year battery life (low-power)" });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: new Guid("e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b"),
                columns: new[] { "AuthorInitials", "AuthorName", "AuthorRole", "Quote" },
                values: new object[] { "PS", "PRITESH M.SHAH", "chairman,Prima Group.", "We are working with M2M Loggers for around 6 years now, and every step of the way they have developed and provided IoT solutions to meet our Real Time Data Transmission requirement." });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"),
                column: "Specs",
                value: new List<string> { "Modbus / OPC-UA / MQTT / DNP3", "−40°C to +75°C operating range", "Plug-n-Play zero-touch provisioning", "IECEx / ATEX Zone 2 certified" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"),
                column: "Specs",
                value: new List<string> { "4G LTE / Wi-Fi / Ethernet", "16 analog + 8 digital I/O", "Plug-n-Play auto-configuration", "IP67 weatherproof enclosure" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f"),
                column: "Specs",
                value: new List<string> { "Solar + battery power management", "Satellite / LTE dual-mode comms", "Plug-n-Play field deployment", "5+ year battery life (low-power)" });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: new Guid("e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b"),
                columns: new[] { "AuthorInitials", "AuthorName", "AuthorRole", "Quote" },
                values: new object[] { "SC", "Sarah Chen", "Head of Digital Transformation, Nexus Manufacturing", "The multi-protocol support was the deciding factor. We had 14 different legacy systems and M2MLogger connected them all without a single custom integration." });
        }
    }
}
