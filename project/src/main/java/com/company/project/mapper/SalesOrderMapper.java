package com.company.project.mapper;

import java.util.stream.Collectors;

import com.company.project.dto.SalesOrderDto;
import com.company.project.dto.SalesOrderItemDto;
import com.company.project.entity.SalesOrder;
import com.company.project.entity.SalesOrderItem;

public class SalesOrderMapper {

    public static SalesOrderDto mapToSalesOrderDto(SalesOrder order) {
        SalesOrderDto dto = new SalesOrderDto();
        dto.setId(order.getId());
        dto.setCustomerId(order.getCustomer().getId());
        dto.setCustomerName(order.getCustomer().getName());
        dto.setInvoiceNo(order.getInvoiceNo());
        dto.setInvoiceDate(order.getInvoiceDate());
        dto.setReferenceNo(order.getReferenceNo());
        dto.setNotes(order.getNotes());
        dto.setTotalExcl(order.getTotalExcl());
        dto.setTotalTax(order.getTotalTax());
        dto.setTotalIncl(order.getTotalIncl());

        if (order.getOrderItems() != null) {
            dto.setOrderItems(
                    order.getOrderItems().stream()
                            .map(SalesOrderMapper::mapToSalesOrderItemDto)
                            .collect(Collectors.toList()));
        }
        return dto;
    }

    public static SalesOrderItemDto mapToSalesOrderItemDto(SalesOrderItem item) {
        SalesOrderItemDto dto = new SalesOrderItemDto();
        dto.setId(item.getId());
        dto.setItemId(item.getItem().getId());
        dto.setItemCode(item.getItem().getItemCode());
        dto.setDescription(item.getItem().getDescription());
        dto.setNote(item.getNote());
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice());
        dto.setTaxRate(item.getTaxRate());
        dto.setExclAmount(item.getExclAmount());
        dto.setTaxAmount(item.getTaxAmount());
        dto.setInclAmount(item.getInclAmount());
        return dto;
    }
}
