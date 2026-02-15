package com.company.project.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.company.project.dto.SalesOrderDto;
import com.company.project.service.SalesOrderService;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/order")
@AllArgsConstructor
public class SalesOrderController {

    private SalesOrderService salesOrderService;

    @PostMapping
    public ResponseEntity<SalesOrderDto> createSalesOrder(@RequestBody SalesOrderDto salesOrderDto) {
        SalesOrderDto savedOrder = salesOrderService.createSalesOrder(salesOrderDto);
        return new ResponseEntity<>(savedOrder, HttpStatus.CREATED);
    }

    @PutMapping("{id}")
    public ResponseEntity<SalesOrderDto> updateSalesOrder(@PathVariable("id") Long orderId,
            @RequestBody SalesOrderDto salesOrderDto) {
        SalesOrderDto updatedOrder = salesOrderService.updateSalesOrder(orderId, salesOrderDto);
        return ResponseEntity.ok(updatedOrder);
    }

    @GetMapping("{id}")
    public ResponseEntity<SalesOrderDto> getSalesOrderById(@PathVariable("id") Long orderId) {
        SalesOrderDto orderDto = salesOrderService.getSalesOrderById(orderId);
        return ResponseEntity.ok(orderDto);
    }

    @GetMapping
    public ResponseEntity<List<SalesOrderDto>> getAllSalesOrders() {
        List<SalesOrderDto> orders = salesOrderService.getAllSalesOrders();
        return ResponseEntity.ok(orders);
    }
}
