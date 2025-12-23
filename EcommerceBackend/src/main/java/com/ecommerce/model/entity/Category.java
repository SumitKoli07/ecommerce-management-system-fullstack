package com.ecommerce.model.entity;

import java.time.LocalDateTime;
import java.util.List;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;


@Entity
@Getter
@Setter
@Table(name = "category",uniqueConstraints = {@jakarta.persistence.UniqueConstraint(columnNames = "category_name" )})
public class Category {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long categoryId;
	@jakarta.persistence.Column(name="category_name",nullable = false)
	private String categoryName;
	private String description;
	@OneToMany(mappedBy = "category")
	private List<Product> products;
	private LocalDateTime createdDate;
	private LocalDateTime updatedDate;

}
