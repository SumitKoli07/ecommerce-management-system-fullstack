package com.ecommerce.service.interfaces;

import java.util.List;

import com.ecommerce.model.dto.OrderRequest;
import com.ecommerce.model.dto.OrderResponse;

public interface OrderService {

    OrderResponse placeOrder(Long userId, OrderRequest request);

    OrderResponse getOrderById(Long orderId);

    List<OrderResponse> getOrdersByUser(Long userId);

    void cancelOrder(Long orderId);
}
