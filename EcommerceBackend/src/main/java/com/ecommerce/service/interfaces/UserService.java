package com.ecommerce.service.interfaces;

import java.util.List;

import com.ecommerce.model.dto.UserRequest;
import com.ecommerce.model.dto.UserResponse;

public interface UserService {

    UserResponse createUser(UserRequest request);

    UserResponse updateUser(Long userId, UserRequest request);

    UserResponse getUserById(Long userId);

    List<UserResponse> getAllUsers();

    void deleteUser(Long userId);
}
