package com.billyclub.points.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;


@Configuration
@EnableWebSecurity
public class SpringSecurityConfig {

    @Autowired
    CustomUserDetailsService userDetailsService;

    @Bean
    public static PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.csrf((csrf)->csrf.disable())
                .authorizeHttpRequests((authorize) ->
                        authorize.requestMatchers("/rgister/**","/dont-forget",
                                        "/console/**","/login/**","/js/**","/css/**",
                                        "/assets/**","/layout/**","/api/v1/**","/index","/").permitAll()
                                .requestMatchers("/events/**").hasAnyRole("ADMIN","USER")
                                .requestMatchers("/profile/**").hasAnyRole("ADMIN","USER")
                                .requestMatchers("/users/**").hasAnyRole("ADMIN","USER")
                                .requestMatchers("/courses/**").hasAnyRole("ADMIN","USER")
                                .requestMatchers("/coveralls/**").hasAnyRole("ADMIN","USER")
//                                .requestMatchers("/players/**").hasAnyRole("ADMIN","USER")
//                              .requestMatchers("/api/v1/**").hasAnyRole("ADMIN","USER")
                                .anyRequest().authenticated()
                ).formLogin(
                        form -> form
                                .loginPage("/login")
                                .loginProcessingUrl("/login")
                                .defaultSuccessUrl("/events/current")
                                .permitAll()
                ).logout(
                        logout -> logout
                                .logoutRequestMatcher(PathPatternRequestMatcher.withDefaults().matcher("/logout"))
                                .permitAll()
                );
        //enables h2 console frames for viewing
        http.headers((headers) -> headers.frameOptions((frameOptions) -> frameOptions.disable()));
//        http.requiresChannel((channel)-> channel.anyRequest().requiresSecure());
        return http.build();
    }

    @Autowired
    public void configureGlobal(AuthenticationManagerBuilder auth) throws Exception {
        auth
                .userDetailsService(userDetailsService)
                .passwordEncoder(passwordEncoder());
    }
}