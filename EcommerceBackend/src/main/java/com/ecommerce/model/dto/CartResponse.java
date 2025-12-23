package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import com.ecommerce.model.entity.Cart;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CartResponse {

    private Long cartId;
    private Long userId;
    private int totalItems;
    private BigDecimal totalPrice;
    private boolean active;
    private LocalDateTime createdDate;
    private LocalDateTime updatedDate;

    private List<CartItemResponse> cartItems;

    // ✅ ADD THIS METHOD
    public static CartResponse fromEntity(Cart cart) {
        CartResponse response = new CartResponse();

        response.setCartId(cart.getCartId());
        response.setUserId(cart.getUser().getUserId());
        response.setTotalItems(cart.getTotalItems());
        response.setTotalPrice(cart.getTotalPrice());
        response.setActive(cart.isActive());
        response.setCreatedDate(cart.getCreatedDate());
        response.setUpdatedDate(cart.getUpdatedDate());

        if (cart.getCartItems() != null) {
            response.setCartItems(
                cart.getCartItems()
                    .stream()
                    .map(CartItemResponse::fromEntity)
                    .collect(Collectors.toList())
            );
        }

        return response;
    }
}
