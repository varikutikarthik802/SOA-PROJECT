package com.ps004.auth.config;

import com.ps004.auth.entity.User;
import com.ps004.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedUser("admin", "admin@stayease.com", "admin123", "Administrator", "+91 9000000001", User.Role.ADMIN);
        seedUser("hotelowner", "owner@stayease.com", "owner123", "Rajesh Sharma", "+91 9000000002", User.Role.OWNER);
        seedUser("traveler", "customer@stayease.com", "customer123", "Ananya Patel", "+91 9000000003", User.Role.CUSTOMER);
    }

    private void seedUser(String username, String email, String rawPassword, String fullName, String phone, User.Role role) {
        if (!userRepository.existsByEmail(email)) {
            User user = User.builder()
                    .username(username)
                    .email(email)
                    .password(passwordEncoder.encode(rawPassword))
                    .fullName(fullName)
                    .phone(phone)
                    .role(role)
                    .enabled(true)
                    .build();
            userRepository.save(user);
        }
    }
}
