package com.ecommerce.model.dto;

import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemResponse {

    private Long productId;
    private String productName;
    private BigDecimal priceAtOrderTime;
    private int quantity;
    private BigDecimal totalPrice;
}
