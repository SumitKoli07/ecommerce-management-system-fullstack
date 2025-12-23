package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import com.ecommerce.model.entity.OrderStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderResponse {

    private Long orderId;
    private int totalItems;
    private BigDecimal totalAmount;

    private String paymentMethod;
    private String paymentStatus;
    private OrderStatus orderStatus;

    private List<OrderItemResponse> items;

    private LocalDateTime createdDate;
}
