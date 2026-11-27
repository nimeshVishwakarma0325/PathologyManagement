package com.example.pathology_management.repository;

import com.example.pathology_management.entity.PathologyTest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PathologyTestRepository extends JpaRepository<PathologyTest, Long> {
    boolean existsByTestCodeIgnoreCase(String testCode);
    List<PathologyTest> findByTestNameContainingIgnoreCaseOrderByTestNameAsc(String search);
    List<PathologyTest> findAllByOrderByTestNameAsc();
}
