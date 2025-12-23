package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ProductResponse {

    private Long productId;
    private String productName;
    private String brandName;
    private BigDecimal price;
    private Integer stock;

    private LocalDate mfgDate;
    private LocalDate expDate;

    private String description;
    private String productImage;

    private Long categoryId;
    private String categoryName;

    private LocalDateTime createdDate;
    private LocalDateTime updatedDate;
}
