package com.company.project.service;

import java.util.List;
import com.company.project.dto.SalesOrderDto;

public interface SalesOrderService {
    SalesOrderDto createSalesOrder(SalesOrderDto salesOrderDto);

    SalesOrderDto updateSalesOrder(Long orderId, SalesOrderDto salesOrderDto);

    SalesOrderDto getSalesOrderById(Long orderId);

    List<SalesOrderDto> getAllSalesOrders();
}
