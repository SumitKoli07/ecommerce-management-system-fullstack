package com.ecommerce.service.interfaces;

import com.ecommerce.model.dto.CartRequest;
import com.ecommerce.model.dto.CartResponse;

public interface CartService {

    CartResponse addToCart(Long userId, CartRequest request);

    CartResponse getCartByUser(Long userId);

    CartResponse updateCartItem(Long cartItemId, int quantity);

    void removeCartItem(Long cartItemId);

    void clearCart(Long userId);
}
