package au.edu.rmit.sept.webapp.controllers;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.LoginRequest;
import au.edu.rmit.sept.webapp.models.RefreshToken;
import au.edu.rmit.sept.webapp.services.AuthService;
import au.edu.rmit.sept.webapp.services.JwtService;
import au.edu.rmit.sept.webapp.services.RefreshTokenService;
import au.edu.rmit.sept.webapp.utils.AuthResponse;
import au.edu.rmit.sept.webapp.utils.RefreshTokenRequest;
import au.edu.rmit.sept.webapp.utils.RegisteredRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/v1/auth/")
public class AuthController {

    private final AuthService authService;
    private final RefreshTokenService refreshTokenService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, RefreshTokenService refreshTokenService, JwtService jwtService) {
        this.authService = authService;
        this.refreshTokenService = refreshTokenService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisteredRequest registerRequest) {
        return ResponseEntity.ok(authService.register(registerRequest));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(authService.login(loginRequest));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refreshToken(@RequestBody RefreshTokenRequest refreshTokenRequest) {

        RefreshToken refreshToken = refreshTokenService.verifyRefreshToken(refreshTokenRequest.getRefreshToken());
        Account user = refreshToken.getUser();

        String accessToken = jwtService.generateToken((UserDetails) user);

        return ResponseEntity.ok(AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken.getRefreshToken())
                .build());
    }
}