package com.ecommerce.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.dto.ProductRequest;
import com.ecommerce.model.dto.ProductResponse;
import com.ecommerce.model.entity.Category;
import com.ecommerce.model.entity.Product;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.service.interfaces.ProductService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    // ================= CREATE PRODUCT =================
    @Override
    public ProductResponse createProduct(ProductRequest request) {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found with id: " + request.getCategoryId()));

        Product product = new Product();
        product.setProductName(request.getProductName());
        product.setBrandName(request.getBrandName());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setDescription(request.getDescription());
        product.setProductImage(request.getProductImage());
        product.setMfgDate(request.getMfgDate());
        product.setExpDate(request.getExpDate());
        product.setCategory(category);
        product.setCreatedDate(LocalDateTime.now());

        Product savedProduct = productRepository.save(product);
        return mapToResponse(savedProduct);
    }

    // ================= UPDATE PRODUCT =================
    @Override
    public ProductResponse updateProduct(Long productId, ProductRequest request) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with id: " + productId));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found with id: " + request.getCategoryId()));

        product.setProductName(request.getProductName());
        product.setBrandName(request.getBrandName());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setDescription(request.getDescription());
        product.setProductImage(request.getProductImage());
        product.setMfgDate(request.getMfgDate());
        product.setExpDate(request.getExpDate());
        product.setCategory(category);
        product.setUpdatedDate(LocalDateTime.now());

        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    // ================= GET PRODUCT BY ID =================
    @Override
    public ProductResponse getProductById(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with id: " + productId));

        return mapToResponse(product);
    }

    // ================= GET ALL PRODUCTS =================
    @Override
    public List<ProductResponse> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= DELETE PRODUCT =================
    @Override
    public void deleteProduct(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with id: " + productId));

        productRepository.delete(product);
    }

    // ================= SEARCH PRODUCTS =================
    @Override
    public List<ProductResponse> searchProducts(String keyword) {

        return productRepository
                .findByProductNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= FILTER BY CATEGORY =================
    @Override
    public List<ProductResponse> getProductsByCategory(Long categoryId) {

        return productRepository
                .findByCategory_CategoryId(categoryId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= ENTITY → DTO MAPPER =================
    private ProductResponse mapToResponse(Product product) {

        return new ProductResponse(
                product.getProductId(),
                product.getProductName(),
                product.getBrandName(),
                product.getPrice(),
                product.getStock(),

                product.getMfgDate(),
                product.getExpDate(),

                product.getDescription(),
                product.getProductImage(),

                product.getCategory().getCategoryId(),
                product.getCategory().getCategoryName(),

                product.getCreatedDate(),
                product.getUpdatedDate()
        );
    }

}
