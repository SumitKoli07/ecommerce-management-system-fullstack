package com.ecommerce.model.dto;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponse {

    private Long userId;

    private String firstName;

    private String lastName;

    private String email;

    private String phoneNumber;

    private boolean active;

    private boolean emailVerified;

    private LocalDateTime createdDate;

    private LocalDateTime updatedDate;
}
