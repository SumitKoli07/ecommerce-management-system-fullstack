package com.ecommerce.model.dto;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReviewResponse {

    private Long reviewId;

    private Long productId;
    private String productName;

    private Long userId;
    private String userName;

    private int rating;
    private String comment;

    private LocalDateTime createdDate;
}
