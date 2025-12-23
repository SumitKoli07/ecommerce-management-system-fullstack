package com.ecommerce.service.impl;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.dto.PaymentRequest;
import com.ecommerce.model.dto.PaymentResponse;
import com.ecommerce.model.entity.Order;
import com.ecommerce.model.entity.OrderStatus;
import com.ecommerce.model.entity.Payment;
import com.ecommerce.model.entity.PaymentMethod;
import com.ecommerce.model.entity.PaymentStatus;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.PaymentRepository;
import com.ecommerce.service.interfaces.PaymentService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    @Override
    public PaymentResponse makePayment(PaymentRequest request) {

        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (paymentRepository.existsByOrderOrderId(order.getOrderId())) {
            throw new IllegalStateException("Payment already done for this order");
        }

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(order.getTotalAmount());
        payment.setPaymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()));
        payment.setPaymentStatus(
                request.getPaymentMethod().equals("COD")
                        ? PaymentStatus.PENDING
                        : PaymentStatus.SUCCESS
        );
        payment.setCreatedDate(LocalDateTime.now());

        // update order status
        order.setOrderStatus(
                payment.getPaymentStatus() == PaymentStatus.SUCCESS
                        ? OrderStatus.PAID
                        : OrderStatus.CREATED
        );

        orderRepository.save(order);
        Payment savedPayment = paymentRepository.save(payment);

        return mapToResponse(savedPayment);
    }

    @Override
    public PaymentResponse getPaymentByOrder(Long orderId) {

        Payment payment = paymentRepository.findAll()
                .stream()
                .filter(p -> p.getOrder().getOrderId().equals(orderId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

        return mapToResponse(payment);
    }

    private PaymentResponse mapToResponse(Payment payment) {

        PaymentResponse response = new PaymentResponse();
        response.setPaymentId(payment.getPaymentId());
        response.setOrderId(payment.getOrder().getOrderId());
        response.setAmount(payment.getAmount());
        response.setPaymentMethod(payment.getPaymentMethod());
        response.setPaymentStatus(payment.getPaymentStatus());
        response.setCreatedDate(payment.getCreatedDate());
        return response;
    }
}
