
package com.ps004.auth.service;

import com.ps004.auth.dto.AuthDTO;
import com.ps004.auth.entity.User;
import com.ps004.auth.repository.UserRepository;
import com.ps004.auth.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    // USER REGISTRATION
    @Transactional
    public AuthDTO.AuthResponse register(AuthDTO.RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException(
                    "Email already registered: " + request.getEmail()
            );
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException(
                    "Username already taken: " + request.getUsername()
            );
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .phone(request.getPhone())
                // Public registration always creates CUSTOMER accounts
                .role(User.Role.CUSTOMER)
                .enabled(true)
                .build();

        User saved = userRepository.save(user);

        String token = jwtTokenProvider.generateToken(
                saved.getEmail(),
                saved.getRole().name(),
                saved.getId()
        );

        return new AuthDTO.AuthResponse(
                token,
                saved.getId(),
                saved.getUsername(),
                saved.getEmail(),
                saved.getFullName(),
                saved.getRole().name()
        );
    }

    // USER LOGIN
    public AuthDTO.AuthResponse login(AuthDTO.LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new BadCredentialsException("Invalid email or password")
                );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {
            throw new BadCredentialsException(
                    "Invalid email or password"
            );
        }

        if (!user.isEnabled()) {
            throw new RuntimeException("Account is disabled");
        }

        String token = jwtTokenProvider.generateToken(
                user.getEmail(),
                user.getRole().name(),
                user.getId()
        );

        return new AuthDTO.AuthResponse(
                token,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().name()
        );
    }

    // GET ALL USERS
    public List<AuthDTO.UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(AuthDTO.UserResponse::from)
                .collect(Collectors.toList());
    }

    // GET USER BY ID
    public AuthDTO.UserResponse getUserById(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found: " + id)
                );

        return AuthDTO.UserResponse.from(user);
    }

    // UPDATE USER
    @Transactional
    public AuthDTO.UserResponse updateUser(
            Long id,
            AuthDTO.RegisterRequest request
    ) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found: " + id)
                );

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());

        if (request.getPassword() != null
                && !request.getPassword().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(request.getPassword())
            );
        }

        return AuthDTO.UserResponse.from(
                userRepository.save(user)
        );
    }

    // DELETE USER
    @Transactional
    public void deleteUser(Long id) {

        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found: " + id);
        }

        userRepository.deleteById(id);
    }

    // ENABLE / DISABLE USER
    @Transactional
    public void toggleUserStatus(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found: " + id)
                );

        user.setEnabled(!user.isEnabled());

        userRepository.save(user);
    }
}
