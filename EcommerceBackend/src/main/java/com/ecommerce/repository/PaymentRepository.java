package com.ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.model.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    boolean existsByOrderOrderId(Long orderId);
}
