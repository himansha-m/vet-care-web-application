package au.edu.rmit.sept.webapp.services;


import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.LoginRequest;
import au.edu.rmit.sept.webapp.models.UserRole;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;
import au.edu.rmit.sept.webapp.utils.AuthResponse;
import au.edu.rmit.sept.webapp.utils.RegisteredRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final PasswordEncoder passwordEncoder;
    private final AccountRepository userRepository;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final AuthenticationManager authenticationManager;
    private final AccountRepository accountRepository;

    public AuthResponse register(RegisteredRequest registerRequest){
        var user = Account.builder()
                .name(registerRequest.getName())
                .email(registerRequest.getEmail())
                .username(registerRequest.getUsername())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .role(UserRole.USER)
                .build();

        Account savedUser = userRepository.save(user);
        var accessToken = jwtService.generateToken((UserDetails) savedUser);
        var refreshToken = refreshTokenService.createRefreshToken(savedUser.getEmail());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken.getRefreshToken())
                .build();

    }

    public AuthResponse login(LoginRequest loginRequest){
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );
        var user = accountRepository.findByEmail(loginRequest.getUsername()).orElseThrow(() -> new UsernameNotFoundException("User not found"));
        var accessToken = jwtService.generateToken((UserDetails) user);
        var refreshToken = refreshTokenService.createRefreshToken(loginRequest.getUsername());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken.getRefreshToken())
                .build();
    }
}
