package com.MrEngineer.AdminBackend.service;

import com.MrEngineer.AdminBackend.entity.Category;
import com.MrEngineer.AdminBackend.entity.FoodItem;
import com.MrEngineer.AdminBackend.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    public Category addCategory(Category category) {
        return categoryRepository.save(category);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public void deleteCategory(Long categoryId) {
        categoryRepository.deleteById(categoryId);
    }

    public Category updateCategory(Long categoryId, Category category) {
        Category category1 = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        category1.setCategoryName(category.getCategoryName());
        category1.setImageUrl(category.getImageUrl());


        return categoryRepository.save(category1);
    }
}
