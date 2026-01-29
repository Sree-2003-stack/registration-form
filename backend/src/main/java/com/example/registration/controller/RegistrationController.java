package com.example.registration.controller;

import com.example.registration.model.RegistrationRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class RegistrationController {

    @PostMapping("/register")
    public String register(@RequestBody RegistrationRequest request) {
        return "User registered: " + request.getFirstName()
                + " " + request.getLastName()
                + ", Email: " + request.getEmail();
    }
}
