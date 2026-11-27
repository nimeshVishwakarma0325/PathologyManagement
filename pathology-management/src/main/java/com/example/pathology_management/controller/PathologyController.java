package com.example.pathology_management.controller;

import com.example.pathology_management.dto.OrderDtos.*;
import com.example.pathology_management.dto.ResultDtos.*;
import com.example.pathology_management.dto.TestDtos.*;
import com.example.pathology_management.service.PathologyService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:4200"})
public class PathologyController {
    private final PathologyService service;
    public PathologyController(PathologyService service) { this.service = service; }
    @PostMapping("/tests") @ResponseStatus(HttpStatus.CREATED)
    public TestResponse createTest(@Valid @RequestBody CreateTestRequest request) { return service.createTest(request); }
    @GetMapping("/tests") public List<TestResponse> getTests(@RequestParam(required=false) String search) { return service.getTests(search); }
    @PostMapping("/orders") @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse createOrder(@Valid @RequestBody CreateOrderRequest request) { return service.createOrder(request); }
    @GetMapping("/orders/today") public List<OrderResponse> todayOrders() { return service.todayOrders(); }
    @GetMapping("/orders/pending") public List<OrderResponse> pendingOrders() { return service.pendingOrders(); }
    @PostMapping("/orders/{orderId}/result") @ResponseStatus(HttpStatus.CREATED)
    public ResultResponse createResult(@PathVariable Long orderId, @Valid @RequestBody CreateResultRequest request) { return service.createResult(orderId, request); }
    @GetMapping("/orders/{orderId}/result") public ResultResponse getResult(@PathVariable Long orderId) { return service.getResult(orderId); }
}
