package com.example.pathology_management.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public final class ResultDtos {
    private ResultDtos() {}
    public record CreateResultRequest(@NotBlank @Size(max=255) String resultValue, @Size(max=2000) String technicianNotes) {}
    public record ResultResponse(Long orderId, String orderNumber, String patientName, String testName,
            String resultValue, String technicianNotes, LocalDateTime completedAt) {}
}
