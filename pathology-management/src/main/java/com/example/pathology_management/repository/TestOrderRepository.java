package com.example.pathology_management.repository;

import com.example.pathology_management.entity.OrderStatus;
import com.example.pathology_management.entity.TestOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface TestOrderRepository extends JpaRepository<TestOrder, Long> {
    List<TestOrder> findByOrderDateOrderByIdDesc(LocalDate orderDate);
    List<TestOrder> findByStatusOrderByOrderDateAscIdAsc(OrderStatus status);
}
