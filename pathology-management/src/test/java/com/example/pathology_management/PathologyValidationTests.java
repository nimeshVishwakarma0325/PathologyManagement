package com.example.pathology_management;

import com.example.pathology_management.dto.TestDtos.CreateTestRequest;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import java.math.BigDecimal;
import static org.junit.jupiter.api.Assertions.*;

class PathologyValidationTests {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test
    void acceptsValidTestRequest() {
        var request = new CreateTestRequest("CBC", "CBC", "Blood", "4-11", new BigDecimal("450.00"));
        assertTrue(validator.validate(request).isEmpty());
    }

    @Test
    void rejectsBlankCodeAndNonPositivePrice() {
        var request = new CreateTestRequest("CBC", " ", "Blood", "4-11", BigDecimal.ZERO);
        assertEquals(2, validator.validate(request).size());
    }
}
