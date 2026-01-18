package com.MrEngineer.AdminBackend.repository;

import com.MrEngineer.AdminBackend.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category,Long> {
}
