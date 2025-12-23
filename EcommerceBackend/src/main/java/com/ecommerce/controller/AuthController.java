package com.ecommerce.controller;

import java.time.LocalDateTime;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.model.dto.AuthRequest;
import com.ecommerce.model.dto.AuthResponse;
import com.ecommerce.model.entity.User;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

	private final UserRepository userRepository;
	private final BCryptPasswordEncoder encoder;
	private final AuthenticationManager authenticationManager;
	private final JwtUtil jwtUtil;

	@PostMapping("/register")
	public String register(@RequestBody User user) {

		user.setPassword(encoder.encode(user.getPassword()));
		user.setActive(true);
		user.setEmailVerified(false);
		user.setCreatedDate(LocalDateTime.now());
		user.setUpdatedDate(LocalDateTime.now());
		userRepository.save(user);
		return "User registered successfully";
	}

	@PostMapping("/login")
	public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {

	    // 1️⃣ Authenticate credentials
	    authenticationManager.authenticate(
	        new UsernamePasswordAuthenticationToken(
	            request.getEmail(),
	            request.getPassword()
	        )
	    );

	    // 2️⃣ Load USER ENTITY from DB
	    User user = userRepository.findByEmail(request.getEmail())
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    // 3️⃣ Generate JWT using ENTITY data
	    String token = jwtUtil.generateToken(
	            user.getUserId(),
	            user.getEmail()
	    );

	    return ResponseEntity.ok(new AuthResponse(token));
	}

}
