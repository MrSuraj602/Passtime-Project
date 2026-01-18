package com.MrEngineer.AdminBackend.service;

import com.MrEngineer.AdminBackend.entity.Category;
import com.MrEngineer.AdminBackend.entity.FoodItem;
import com.MrEngineer.AdminBackend.repository.CategoryRepository;
import com.MrEngineer.AdminBackend.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodItemService {

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public FoodItem addFoodItem(Long categoryId, FoodItem foodItem) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        foodItem.setCategory(category);
        return foodItemRepository.save(foodItem);
    }

    public FoodItem updateFoodItem(Long itemId, FoodItem updatedItem) {
        FoodItem item = foodItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        item.setFoodName(updatedItem.getFoodName());
        item.setPrice(updatedItem.getPrice());
        item.setDescription(updatedItem.getDescription());
        item.setImageUrl(updatedItem.getImageUrl());

        return foodItemRepository.save(item);
    }

    public void deleteFoodItem(Long itemId) {
        foodItemRepository.deleteById(itemId);
    }

    public List<FoodItem> getAllItems() {
        return foodItemRepository.findAll();
    }

    public List<FoodItem> getItemsByCategory(Long categoryId) {
        return foodItemRepository.findByCategoryId(categoryId);
    }

    public FoodItem getItemById(Long itemId) {
        return foodItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));
    }
}
