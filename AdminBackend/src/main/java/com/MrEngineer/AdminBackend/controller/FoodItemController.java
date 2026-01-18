package com.MrEngineer.AdminBackend.controller;

import com.MrEngineer.AdminBackend.entity.FoodItem;
import com.MrEngineer.AdminBackend.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/food")
public class FoodItemController {

    @Autowired
    private FoodItemService foodItemService;

    @PostMapping("/category/{categoryId}")
    public FoodItem addFoodItem(
            @PathVariable Long categoryId,
            @RequestBody FoodItem foodItem) {
        return foodItemService.addFoodItem(categoryId, foodItem);
    }

    @PutMapping("/{itemId}")
    public FoodItem updateFoodItem(
            @PathVariable Long itemId,
            @RequestBody FoodItem foodItem) {
        return foodItemService.updateFoodItem(itemId, foodItem);
    }

    @DeleteMapping("/{itemId}")
    public String deleteFoodItem(@PathVariable Long itemId) {
        foodItemService.deleteFoodItem(itemId);
        return "Food item deleted successfully";
    }

    @GetMapping
    public List<FoodItem> getAllItems() {
        return foodItemService.getAllItems();
    }

    @GetMapping("/category/{categoryId}")
    public List<FoodItem> getItemsByCategory(@PathVariable Long categoryId) {
        return foodItemService.getItemsByCategory(categoryId);
    }

    @GetMapping("/{itemId}")
    public FoodItem getItemById(@PathVariable Long itemId) {
        return foodItemService.getItemById(itemId);
    }
}
