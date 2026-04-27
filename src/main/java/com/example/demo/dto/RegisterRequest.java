package com.example.demo.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String studentId;
    private String email;
    private String password;
}
