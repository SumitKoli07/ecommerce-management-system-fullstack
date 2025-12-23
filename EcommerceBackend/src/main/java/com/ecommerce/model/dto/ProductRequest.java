package com.ecommerce.model.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductRequest {

    @NotBlank
    private String productName;

    @NotBlank
    private String brandName;

    @NotNull
    @Positive
    private BigDecimal price;

    @NotNull
    private Integer stock;

    private LocalDate mfgDate;
    private LocalDate expDate;

    private String description;
    private String productImage;

    @NotNull
    private Long categoryId;   // (relationship handled by ID)
}
