package com.ems.www.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.LoginRequestDTO;
import com.ems.www.dto.LoginResponseDTO;
import com.ems.www.model.User;
import com.ems.www.repository.UserRepository;
import com.ems.www.security.JwtUtil;

@RestController
@RequestMapping("/users/auth")
public class AuthController 
{
    @Autowired
    UserRepository ur;

    @Autowired
    BCryptPasswordEncoder encoder;

    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody LoginRequestDTO dto) 
    {
        User user = ur.findByUsername(dto.getUsername()).orElseThrow(() -> new RuntimeException("Invalid username"));

        if (!encoder.matches(dto.getPassword(), user.getPassword())) 
        {
            throw new RuntimeException("Invalid password");
        }

        String token = JwtUtil.generateToken(user.getUsername(), user.getRole().name(), user.getEmployee().getId().toString());

        return new LoginResponseDTO(token, user.getRole().name());
    }
}
