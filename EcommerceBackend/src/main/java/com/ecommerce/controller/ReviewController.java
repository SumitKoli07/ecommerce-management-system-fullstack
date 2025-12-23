package com.ecommerce.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.model.dto.ReviewRequest;
import com.ecommerce.model.dto.ReviewResponse;
import com.ecommerce.service.interfaces.ReviewService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/{userId}")
    public ResponseEntity<ReviewResponse> addReview(
            @PathVariable Long userId,
            @RequestBody ReviewRequest request) {

        return ResponseEntity.ok(reviewService.addReview(userId, request));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<ReviewResponse>> getReviews(
            @PathVariable Long productId) {

        return ResponseEntity.ok(reviewService.getReviewsByProduct(productId));
    }
}
