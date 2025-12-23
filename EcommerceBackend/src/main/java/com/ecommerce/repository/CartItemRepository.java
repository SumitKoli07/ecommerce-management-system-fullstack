package com.ecommerce.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.model.entity.Cart;
import com.ecommerce.model.entity.CartItem;
import com.ecommerce.model.entity.Product;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    // 🔑 find item in cart for a product
    Optional<CartItem> findByCartAndProduct(Cart cart, Product product);
}
