package com.gameproposer_Webf.seed;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Role;
import com.gameproposer_Webf.data.entity.User;
import com.gameproposer_Webf.data.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class DemoUserSeeder {

    @Bean
    CommandLineRunner seedDemoUsers(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.seed.admin-password:AdminPass123!}") String adminPass,
            @Value("${app.seed.player-password:PlayerPass123!}") String playerPass
    ) {
        return args -> {
            if (!userRepository.existsByEmailIgnoreCase("admin@gameproposer.local")) {
                User admin = new User(
                        "Demo Admin",
                        "admin@gameproposer.local",
                        passwordEncoder.encode(adminPass),
                        Role.ADMIN
                );
                admin.setPreferredGenres(Set.of(Genre.RPG, Genre.STRATEGY));
                userRepository.save(admin);
            }

            if (!userRepository.existsByEmailIgnoreCase("player@gameproposer.local")) {
                User player = new User(
                        "Demo Játékos",
                        "player@gameproposer.local",
                        passwordEncoder.encode(playerPass),
                        Role.USER
                );
                player.setPreferredGenres(Set.of(Genre.RPG, Genre.INDIE, Genre.ROGUELIKE));
                userRepository.save(player);
            }
        };
    }
}