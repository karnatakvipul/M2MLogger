using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace M2MLogger.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddEmailPhoneToDemo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Email",
                table: "DemoRequests",
                type: "character varying(150)",
                maxLength: 150,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Phone",
                table: "DemoRequests",
                type: "character varying(25)",
                maxLength: 25,
                nullable: true);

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
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Email",
                table: "DemoRequests");

            migrationBuilder.DropColumn(
                name: "Phone",
                table: "DemoRequests");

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
        }
    }
}
