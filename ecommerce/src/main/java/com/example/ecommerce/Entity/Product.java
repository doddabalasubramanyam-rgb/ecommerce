package com.example.ecommerce.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
@Entity
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message="Product name is required")
    private String name;
    @NotBlank(message="Product description is required")
    private String description;
    @NotNull(message="Product price is required")
    private Double price;
    @NotNull(message="Product quantity is required")
    private Long quantity;
}