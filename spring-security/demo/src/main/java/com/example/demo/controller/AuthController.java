package com.example.demo.controller;

import java.util.Collections;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
// import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.LoginRequestDTO;
import com.example.demo.dto.LoginResponseDTO;
import com.example.demo.dto.RefreshTokenRequestDTO;
import com.example.demo.dto.SignupRequestDTO;
import com.example.demo.dto.SignupResponseDTO;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.util.JwtUtil;

// import io.jsonwebtoken.security.Password;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/public/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO loginRequestDTO) {
       try{
            // Authentication logic here
            UsernamePasswordAuthenticationToken authToken = 
                new UsernamePasswordAuthenticationToken(loginRequestDTO.getUsername(), loginRequestDTO.getPassword());
            
            Authentication authentication = authenticationManager.authenticate(authToken);

            User principal = (User)authentication.getPrincipal();

            // generate JWT token logic here

            String accessToken = jwtUtil.generateAccessToken(principal);
            String refreshToken = jwtUtil.generateRefreshToken(principal);

            return ResponseEntity.status(HttpStatus.OK).body(new LoginResponseDTO(accessToken, principal.getUsername(), refreshToken));
       }

       catch(AuthenticationException ex){

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
       }
        
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<?> refreshToken(@RequestBody RefreshTokenRequestDTO refreshTokenRequestDTO){
        String refreshToken = refreshTokenRequestDTO.getRefreshToken();

        try{
            if(jwtUtil.validateToken(refreshToken)){
                String username = jwtUtil.extractUsername(refreshToken);
                
                User userOpt = userRepository.findByUsername(username).orElseThrow(() -> new Exception("USER NOT FOUND"));

                String newAccessToken = jwtUtil.generateAccessToken(userOpt);

                return ResponseEntity.status(HttpStatus.OK).body(new LoginResponseDTO(newAccessToken, username, refreshToken));
            }
            else{
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Refresh Token");
            }
        }catch(Exception e){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Refresh Token");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<SignupResponseDTO> register(@RequestBody SignupRequestDTO signupRequestDTO){
        Optional<User> existingUser = userRepository.findByUsername(signupRequestDTO.getUsername());

        if(existingUser.isPresent()){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new SignupResponseDTO("Username already exists"));
        }

        User newUser = User.builder()
            .username(signupRequestDTO.getUsername())
            .email(signupRequestDTO.getEmail())
            .password(passwordEncoder.encode(signupRequestDTO.getPassword()))
            .roles(signupRequestDTO.getRoles() != null ? signupRequestDTO.getRoles() : Collections.singletonList("ROLE_USER"))
            .build();

        userRepository.save(newUser);

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(new SignupResponseDTO(newUser.getUsername(), newUser.getEmail()));
    }
}
