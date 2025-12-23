package com.ecommerce.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.dto.AddressRequest;
import com.ecommerce.model.dto.AddressResponse;
import com.ecommerce.model.entity.Address;
import com.ecommerce.model.entity.User;
import com.ecommerce.repository.AddressRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.interfaces.AddressService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    // ================= CREATE =================
    @Override
    public AddressResponse createAddress(AddressRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Only one default address per user
        if (request.isDefaultAddress()) {
            addressRepository.findByUser_UserId(user.getUserId())
                    .forEach(address -> {
                        address.setDefaultAddress(false);
                        addressRepository.save(address);
                    });
        }

        Address address = new Address();
        address.setUser(user);
        address.setFullName(request.getFullName());
        address.setPhoneNumber(request.getPhoneNumber());
        address.setAddressLine1(request.getAddressLine1());
        address.setAddressLine2(request.getAddressLine2());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());
        address.setCountry(request.getCountry());
        address.setAddressType(request.getAddressType());
        address.setDefaultAddress(request.isDefaultAddress());
        address.setCreatedDate(LocalDateTime.now());

        Address savedAddress = addressRepository.save(address);

        return mapToResponse(savedAddress);
    }

    // ================= UPDATE =================
    @Override
    public AddressResponse updateAddress(Long addressId, AddressRequest request) {

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (request.isDefaultAddress()) {
            addressRepository.findByUser_UserId(user.getUserId())
                    .forEach(existingAddress -> {
                        existingAddress.setDefaultAddress(false);
                        addressRepository.save(existingAddress);
                    });
        }

        address.setUser(user);
        address.setFullName(request.getFullName());
        address.setPhoneNumber(request.getPhoneNumber());
        address.setAddressLine1(request.getAddressLine1());
        address.setAddressLine2(request.getAddressLine2());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());
        address.setCountry(request.getCountry());
        address.setAddressType(request.getAddressType());
        address.setDefaultAddress(request.isDefaultAddress());
        address.setUpdatedDate(LocalDateTime.now());

        Address updatedAddress = addressRepository.save(address);

        return mapToResponse(updatedAddress);
    }

    // ================= GET BY ID =================
    @Override
    public AddressResponse getAddressById(Long addressId) {

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        return mapToResponse(address);
    }

    // ================= GET ALL BY USER =================
    @Override
    public List<AddressResponse> getAddressesByUser(Long userId) {

        return addressRepository.findByUser_UserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= DELETE =================
    @Override
    public void deleteAddress(Long addressId) {

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        addressRepository.delete(address);
    }

    // ================= MAPPER =================
    private AddressResponse mapToResponse(Address address) {

        AddressResponse response = new AddressResponse();
        response.setAddressId(address.getAddressId());
        response.setUserId(address.getUser().getUserId());
        response.setFullName(address.getFullName());
        response.setPhoneNumber(address.getPhoneNumber());
        response.setAddressLine1(address.getAddressLine1());
        response.setAddressLine2(address.getAddressLine2());
        response.setCity(address.getCity());
        response.setState(address.getState());
        response.setPincode(address.getPincode());
        response.setCountry(address.getCountry());
        response.setAddressType(address.getAddressType());
        response.setDefaultAddress(address.isDefaultAddress());
        response.setCreatedDate(address.getCreatedDate());
        response.setUpdatedDate(address.getUpdatedDate());

        return response;
    }
}
