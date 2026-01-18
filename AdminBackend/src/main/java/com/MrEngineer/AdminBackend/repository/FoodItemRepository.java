package com.MrEngineer.AdminBackend.repository;

import com.MrEngineer.AdminBackend.entity.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodItemRepository extends JpaRepository<FoodItem,Long> {
    List<FoodItem> findByCategoryId(Long categoryId);
}
