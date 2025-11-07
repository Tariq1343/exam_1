package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@CrossOrigin(origins = "http://localhost:5173") // your React app port
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository repo;

    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        if (repo.findByEmail(user.getEmail()) != null) {
            return "User already exists";
        }
        repo.save(user);
        return "Signup successful";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        User found = repo.findByEmailAndPassword(user.getEmail(), user.getPassword());
        if (found != null)
            return "Login successful";
        else
            return "Invalid credentials";
    }
}
