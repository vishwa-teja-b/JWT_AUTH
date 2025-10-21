package com.example.demo.dto;

import lombok.Data;

@Data
public class LoginRequestDTO {
    // private String jwt;
    private String username;
    private String password;
}
