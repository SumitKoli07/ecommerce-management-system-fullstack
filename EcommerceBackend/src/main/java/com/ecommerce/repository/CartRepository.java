package com.ecommerce.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.model.entity.Cart;
import com.ecommerce.model.entity.User;

public interface CartRepository extends JpaRepository<Cart, Long> {

    // 🔑 active cart for a user
    Optional<Cart> findByUserAndActiveTrue(User user);
}
