package com.example.pathology_management.service;

import com.example.pathology_management.dto.OrderDtos.*;
import com.example.pathology_management.dto.ResultDtos.*;
import com.example.pathology_management.dto.TestDtos.*;
import com.example.pathology_management.entity.*;
import com.example.pathology_management.exception.ConflictException;
import com.example.pathology_management.exception.NotFoundException;
import com.example.pathology_management.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.Locale;

@Service
public class PathologyService {
    private final PathologyTestRepository tests;
    private final TestOrderRepository orders;
    private final TestResultRepository results;
    public PathologyService(PathologyTestRepository tests, TestOrderRepository orders, TestResultRepository results) {
        this.tests = tests; this.orders = orders; this.results = results;
    }
    @Transactional
    public TestResponse createTest(CreateTestRequest request) {
        if (tests.existsByTestCodeIgnoreCase(request.testCode().trim())) throw new ConflictException("Test code already exists.");
        PathologyTest t = new PathologyTest(); t.setTestName(request.testName().trim()); t.setTestCode(request.testCode().trim().toUpperCase(Locale.ROOT));
        t.setSampleType(request.sampleType().trim()); t.setNormalRange(request.normalRange().trim()); t.setPrice(request.price());
        return testResponse(tests.save(t));
    }
    @Transactional(readOnly=true)
    public List<TestResponse> getTests(String search) {
        List<PathologyTest> found = search == null || search.isBlank() ? tests.findAllByOrderByTestNameAsc() : tests.findByTestNameContainingIgnoreCaseOrderByTestNameAsc(search.trim());
        return found.stream().map(PathologyService::testResponse).toList();
    }
    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {
        PathologyTest test = tests.findById(request.testId()).orElseThrow(() -> new NotFoundException("Selected pathology test was not found."));
        TestOrder order = new TestOrder(); order.setPatientName(request.patientName().trim()); order.setPhone(request.phone().trim()); order.setPathologyTest(test);
        order.setOrderDate(LocalDate.now()); order.setOrderNumber("PO-"+UUID.randomUUID().toString().substring(0, 8).toUpperCase()); order.setStatus(OrderStatus.PENDING);
        return orderResponse(orders.save(order));
    }
    @Transactional(readOnly=true)
    public List<OrderResponse> todayOrders() { return orders.findByOrderDateOrderByIdDesc(LocalDate.now()).stream().map(PathologyService::orderResponse).toList(); }
    @Transactional(readOnly=true)
    public List<OrderResponse> pendingOrders() { return orders.findByStatusOrderByOrderDateAscIdAsc(OrderStatus.PENDING).stream().map(PathologyService::orderResponse).toList(); }
    @Transactional
    public ResultResponse createResult(Long orderId, CreateResultRequest request) {
        TestOrder order = orders.findById(orderId).orElseThrow(() -> new NotFoundException("Order was not found."));
        if (order.getStatus() != OrderStatus.PENDING || results.existsByTestOrderId(orderId)) throw new ConflictException("This order already has a result.");
        TestResult result = new TestResult(); result.setTestOrder(order); result.setResultValue(request.resultValue().trim());
        result.setTechnicianNotes(request.technicianNotes() == null ? null : request.technicianNotes().trim()); result.setCompletedAt(LocalDateTime.now());
        results.save(result); order.setStatus(OrderStatus.COMPLETED); orders.save(order);
        return resultResponse(result);
    }
    @Transactional(readOnly=true)
    public ResultResponse getResult(Long orderId) { return results.findByTestOrderId(orderId).map(PathologyService::resultResponse).orElseThrow(() -> new NotFoundException("Completed result was not found for this order.")); }
    private static TestResponse testResponse(PathologyTest t) { return new TestResponse(t.getId(), t.getTestName(), t.getTestCode(), t.getSampleType(), t.getNormalRange(), t.getPrice()); }
    private static OrderResponse orderResponse(TestOrder o) { return new OrderResponse(o.getId(), o.getOrderNumber(), o.getPatientName(), o.getPhone(), o.getPathologyTest().getId(), o.getPathologyTest().getTestName(), o.getOrderDate(), o.getStatus()); }
    private static ResultResponse resultResponse(TestResult r) { TestOrder o = r.getTestOrder(); return new ResultResponse(o.getId(), o.getOrderNumber(), o.getPatientName(), o.getPathologyTest().getTestName(), r.getResultValue(), r.getTechnicianNotes(), r.getCompletedAt()); }
}
