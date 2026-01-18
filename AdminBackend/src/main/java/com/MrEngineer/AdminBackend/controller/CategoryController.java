package com.MrEngineer.AdminBackend.controller;

import com.MrEngineer.AdminBackend.entity.Category;
import com.MrEngineer.AdminBackend.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/category")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @PostMapping
    public Category addCategory(@RequestBody Category category) {
        return categoryService.addCategory(category);
    }

    @GetMapping
    public List<Category> getAllCategories() {
        return categoryService.getAllCategories();
    }



    @DeleteMapping("/{categoryId}")
    public String deleteCategory(@PathVariable Long categoryId){
        categoryService.deleteCategory(categoryId);
        return "Category deleted Successfully";
    }

    @PutMapping("{categoryId}")
    public Category updateFoodItem(
            @PathVariable Long categoryId,
            @RequestBody Category category
    ){
        return categoryService.updateCategory(categoryId,category);
    }

    
}
