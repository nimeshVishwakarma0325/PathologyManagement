package com.example.pathology_management.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public final class TestDtos {
    private TestDtos() {}
    public record CreateTestRequest(@NotBlank @Size(max=100) String testName,
            @NotBlank @Size(max=50) String testCode, @NotBlank @Size(max=50) String sampleType,
            @NotBlank @Size(max=100) String normalRange, @NotNull @DecimalMin(value="0.01") BigDecimal price) {}
    public record TestResponse(Long id, String testName, String testCode, String sampleType, String normalRange, BigDecimal price) {}
}
