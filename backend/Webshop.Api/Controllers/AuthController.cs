using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Webshop.Api.Models;

namespace Webshop.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IConfiguration config) : ControllerBase
{
    // GET /api/auth/google/login  — redirects to Google consent screen
    [HttpGet("google/login")]
    public IActionResult GoogleLogin([FromQuery] string? returnUrl)
    {
        var frontendUrl = config["Frontend:Url"] ?? "http://localhost:5200";
        var redirectUrl = $"{frontendUrl}{returnUrl ?? "/"}";

        var properties = new AuthenticationProperties
        {
            RedirectUri = $"/api/auth/google/complete?returnUrl={Uri.EscapeDataString(redirectUrl)}"
        };

        return Challenge(properties, GoogleDefaults.AuthenticationScheme);
    }

    // GET /api/auth/google/complete  — called after Google callback, sets cookie and redirects
    [HttpGet("google/complete")]
    public async Task<IActionResult> GoogleComplete([FromQuery] string returnUrl)
    {
        var result = await HttpContext.AuthenticateAsync(GoogleDefaults.AuthenticationScheme);
        if (!result.Succeeded) return Redirect($"{config["Frontend:Url"] ?? "http://localhost:5200"}/login?error=auth_failed");

        var principal = result.Principal;
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, principal.FindFirstValue(ClaimTypes.NameIdentifier) ?? ""),
            new(ClaimTypes.Name,  principal.FindFirstValue(ClaimTypes.Name) ?? ""),
            new(ClaimTypes.Email, principal.FindFirstValue(ClaimTypes.Email) ?? ""),
            new("avatar",         principal.FindFirstValue("urn:google:picture") ?? "")
        };

        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identity));

        return Redirect(returnUrl);
    }

    // GET /api/auth/me  — returns the current user or 401
    [HttpGet("me")]
    [Authorize]
    public IActionResult Me()
    {
        var user = new User
        {
            Id        = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "",
            Name      = User.FindFirstValue(ClaimTypes.Name) ?? "",
            Email     = User.FindFirstValue(ClaimTypes.Email) ?? "",
            AvatarUrl = User.FindFirstValue("avatar")
        };
        return Ok(user);
    }

    // POST /api/auth/logout
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return Ok();
    }
}
