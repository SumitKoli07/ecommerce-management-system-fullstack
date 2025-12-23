package com.ecommerce.service.interfaces;

import java.util.List;

import com.ecommerce.model.dto.ReviewRequest;
import com.ecommerce.model.dto.ReviewResponse;

public interface ReviewService {

    ReviewResponse addReview(Long userId, ReviewRequest request);

    List<ReviewResponse> getReviewsByProduct(Long productId);
}
