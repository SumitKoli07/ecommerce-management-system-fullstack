package com.ecommerce.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.model.dto.AddressRequest;
import com.ecommerce.model.dto.AddressResponse;
import com.ecommerce.service.interfaces.AddressService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    // ================= CREATE =================
    @PostMapping
    public ResponseEntity<AddressResponse> createAddress(
            @Valid @RequestBody AddressRequest request) {

        AddressResponse response = addressService.createAddress(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ================= UPDATE =================
    @PutMapping("/{addressId}")
    public ResponseEntity<AddressResponse> updateAddress(
            @PathVariable Long addressId,
            @Valid @RequestBody AddressRequest request) {

        AddressResponse response = addressService.updateAddress(addressId, request);
        return ResponseEntity.ok(response);
    }

    // ================= GET BY ID =================
    @GetMapping("/{addressId}")
    public ResponseEntity<AddressResponse> getAddressById(
            @PathVariable Long addressId) {

        AddressResponse response = addressService.getAddressById(addressId);
        return ResponseEntity.ok(response);
    }

    // ================= GET ALL BY USER =================
    @GetMapping
    public ResponseEntity<List<AddressResponse>> getAddressesByUser(
            @RequestParam Long userId) {

        List<AddressResponse> responses = addressService.getAddressesByUser(userId);
        return ResponseEntity.ok(responses);
    }

    // ================= DELETE =================
    @DeleteMapping("/{addressId}")
    public ResponseEntity<Void> deleteAddress(
            @PathVariable Long addressId) {

        addressService.deleteAddress(addressId);
        return ResponseEntity.noContent().build();
    }
}
