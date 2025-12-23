package com.ecommerce.model.dto;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddressResponse {

    private Long addressId;

    private Long userId;

    private String fullName;

    private String phoneNumber;

    private String addressLine1;

    private String addressLine2;

    private String city;

    private String state;

    private String pincode;

    private String country;

    private String addressType;

    private boolean defaultAddress;

    private LocalDateTime createdDate;

    private LocalDateTime updatedDate;
}
