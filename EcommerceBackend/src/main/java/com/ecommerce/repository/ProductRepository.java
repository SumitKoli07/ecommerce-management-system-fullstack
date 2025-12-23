package com.ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.model.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // search by product name
    List<Product> findByProductNameContainingIgnoreCase(String keyword);

    // filter by category id
    List<Product> findByCategory_CategoryId(Long categoryId);

    // optional: check duplicate product (brand + name)
    boolean existsByProductNameAndBrandName(String productName, String brandName);
}
