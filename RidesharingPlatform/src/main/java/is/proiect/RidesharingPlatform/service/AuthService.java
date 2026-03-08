package is.proiect.RidesharingPlatform.service;

import io.jsonwebtoken.Jwt;
import is.proiect.RidesharingPlatform.dto.AuthResponse;
import is.proiect.RidesharingPlatform.dto.LoginRequest;
import is.proiect.RidesharingPlatform.dto.RegisterRequest;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public void register(RegisterRequest request) {
        if(userRepository.findByEmail(request.email()).isPresent()){
            throw new IllegalStateException("Adresa de email este deja folosita!");
        }

        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(request.role());

        userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        var user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new IllegalStateException("Eroare la autentificare"));

        var token = jwtService.generateToken(user);

        return new AuthResponse(token);
    }
}
