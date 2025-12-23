package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.ecommerce.model.entity.CartItem;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CartItemResponse {

    private Long cartItemId;
    private Long productId;
    private String productName;
    private int quantity;
    private BigDecimal priceAtAddTime;
    private BigDecimal totalPrice;
    private LocalDateTime createdDate;

    public static CartItemResponse fromEntity(CartItem item) {
        CartItemResponse response = new CartItemResponse();

        response.setCartItemId(item.getCartItemId());
        response.setProductId(item.getProduct().getProductId());
        response.setProductName(item.getProduct().getProductName());
        response.setQuantity(item.getQuantity());
        response.setPriceAtAddTime(item.getPriceAtAddTime());
        response.setTotalPrice(item.getTotalPrice());
        response.setCreatedDate(item.getCreatedDate());

        return response;
    }
}
