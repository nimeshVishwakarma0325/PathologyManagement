package com.example.pathology_management.repository;

import com.example.pathology_management.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TestResultRepository extends JpaRepository<TestResult, Long> {
    boolean existsByTestOrderId(Long orderId);
    Optional<TestResult> findByTestOrderId(Long orderId);
}
