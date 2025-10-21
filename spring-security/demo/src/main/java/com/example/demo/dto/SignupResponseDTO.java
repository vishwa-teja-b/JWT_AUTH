package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
// import lombok.RequiredArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
// @RequiredArgsConstructor
public class SignupResponseDTO {
    private String username;
    private String email;

    public SignupResponseDTO(String username, String email) {
        this.username = username;
        this.email = email;
    }
    private String errorMessage;

    public SignupResponseDTO(String errorMessage) {
        this.errorMessage = errorMessage;
    }
}
