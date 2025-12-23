package com.ecommerce.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.dto.ReviewRequest;
import com.ecommerce.model.dto.ReviewResponse;
import com.ecommerce.model.entity.Product;
import com.ecommerce.model.entity.Review;
import com.ecommerce.model.entity.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.ReviewRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.interfaces.ReviewService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    public ReviewResponse addReview(Long userId, ReviewRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (reviewRepository.existsByUserUserIdAndProductProductId(userId, product.getProductId())) {
            throw new IllegalStateException("You already reviewed this product");
        }

        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setCreatedDate(LocalDateTime.now());

        Review savedReview = reviewRepository.save(review);

        return mapToResponse(savedReview);
    }

    @Override
    public List<ReviewResponse> getReviewsByProduct(Long productId) {

        return reviewRepository.findByProductProductId(productId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ReviewResponse mapToResponse(Review review) {

        ReviewResponse response = new ReviewResponse();
        response.setReviewId(review.getReviewId());
        response.setProductId(review.getProduct().getProductId());
        response.setProductName(review.getProduct().getProductName());
        response.setUserId(review.getUser().getUserId());
        response.setUserName(
                review.getUser().getFirstName() + " " + review.getUser().getLastName()
        );
        response.setRating(review.getRating());
        response.setComment(review.getComment());
        response.setCreatedDate(review.getCreatedDate());
        return response;
    }
}
