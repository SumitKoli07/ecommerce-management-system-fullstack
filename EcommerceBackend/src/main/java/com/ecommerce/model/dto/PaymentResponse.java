package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.ecommerce.model.entity.PaymentMethod;
import com.ecommerce.model.entity.PaymentStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentResponse {

    private Long paymentId;
    private Long orderId;

    private BigDecimal amount;
    private PaymentMethod paymentMethod;
    private PaymentStatus paymentStatus;

    private LocalDateTime createdDate;
}
