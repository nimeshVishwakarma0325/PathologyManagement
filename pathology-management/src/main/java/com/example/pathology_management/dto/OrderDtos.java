package com.example.pathology_management.dto;

import com.example.pathology_management.entity.OrderStatus;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

public final class OrderDtos {
    private OrderDtos() {}
    public record CreateOrderRequest(@NotBlank @Size(max=100) String patientName,
            @NotBlank @Pattern(regexp="[0-9]{7,15}", message="Phone must contain 7 to 15 digits") String phone,
            @NotNull @Positive Long testId) {}
    public record OrderResponse(Long id, String orderNumber, String patientName, String phone,
            Long testId, String testName, LocalDate orderDate, OrderStatus status) {}
}
