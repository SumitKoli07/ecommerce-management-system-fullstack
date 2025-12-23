package com.ecommerce.service.impl;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.dto.CartRequest;
import com.ecommerce.model.dto.CartResponse;
import com.ecommerce.model.entity.Cart;
import com.ecommerce.model.entity.CartItem;
import com.ecommerce.model.entity.Product;
import com.ecommerce.model.entity.User;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.interfaces.CartService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    // ================= ADD TO CART =================
    @Override
    public CartResponse addToCart(Long userId, CartRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (product.getStock() < request.getQuantity()) {
            throw new IllegalArgumentException("Insufficient stock");
        }

        Cart cart = cartRepository.findByUserAndActiveTrue(user)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    newCart.setActive(true);
                    newCart.setCreatedDate(LocalDateTime.now());
                    return cartRepository.save(newCart);
                });

        Optional<CartItem> existingItem =
                cartItemRepository.findByCartAndProduct(cart, product);

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + request.getQuantity());
            item.setTotalPrice(
                    item.getPriceAtAddTime().multiply(BigDecimal.valueOf(item.getQuantity()))
            );
            cartItemRepository.save(item);
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(request.getQuantity());
            item.setPriceAtAddTime(product.getPrice());
            item.setTotalPrice(
                    product.getPrice().multiply(BigDecimal.valueOf(request.getQuantity()))
            );
            item.setCreatedDate(LocalDateTime.now());
            cartItemRepository.save(item);
        }

        recalculateCart(cart);
        return CartResponse.fromEntity(cart);
    }

    // ================= GET CART =================
    @Override
    public CartResponse getCartByUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserAndActiveTrue(user)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        // ✅ FIX: ensure totals are always correct
        recalculateCart(cart);

        return CartResponse.fromEntity(cart);
    }

    // ================= UPDATE CART ITEM =================
    @Override
    public CartResponse updateCartItem(Long cartItemId, int quantity) {

        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (quantity <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            item.setTotalPrice(
                    item.getPriceAtAddTime().multiply(BigDecimal.valueOf(quantity))
            );
            item.setUpdatedDate(LocalDateTime.now());
            cartItemRepository.save(item);
        }

        Cart cart = item.getCart();
        recalculateCart(cart);
        return CartResponse.fromEntity(cart);
    }

    // ================= REMOVE ITEM =================
    @Override
    public void removeCartItem(Long cartItemId) {

        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        Cart cart = item.getCart();
        cartItemRepository.delete(item);
        recalculateCart(cart);
    }

    // ================= CLEAR CART =================
    @Override
    public void clearCart(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserAndActiveTrue(user)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        cartItemRepository.deleteAll(cart.getCartItems());
        cart.setTotalItems(0);
        cart.setTotalPrice(BigDecimal.ZERO);
        cart.setUpdatedDate(LocalDateTime.now());
        cartRepository.save(cart);
    }

    // ================= HELPER =================
    private void recalculateCart(Cart cart) {

        int totalItems = cart.getCartItems()
                .stream()
                .mapToInt(CartItem::getQuantity)
                .sum();

        BigDecimal totalPrice = cart.getCartItems()
                .stream()
                .map(CartItem::getTotalPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        cart.setTotalItems(totalItems);
        cart.setTotalPrice(totalPrice);
        cart.setUpdatedDate(LocalDateTime.now());
        cartRepository.save(cart);
    }
}