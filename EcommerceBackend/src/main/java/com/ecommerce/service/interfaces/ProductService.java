package com.ecommerce.service.interfaces;

import java.util.List;

import com.ecommerce.model.dto.ProductRequest;
import com.ecommerce.model.dto.ProductResponse;

public interface ProductService {

    // CREATE
    ProductResponse createProduct(ProductRequest request);

    // UPDATE
    ProductResponse updateProduct(Long productId, ProductRequest request);

    // READ
    ProductResponse getProductById(Long productId);

    List<ProductResponse> getAllProducts();

    // DELETE
    void deleteProduct(Long productId);

    // SEARCH
    List<ProductResponse> searchProducts(String keyword);

    // FILTER
    List<ProductResponse> getProductsByCategory(Long categoryId);
}
