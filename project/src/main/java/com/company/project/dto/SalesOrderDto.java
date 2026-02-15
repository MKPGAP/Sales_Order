package com.company.project.dto;

import java.time.LocalDate;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrderDto {
    private Long id;
    private Long customerId;
    private String customerName; // read-only, populated on GET
    private String invoiceNo;
    private LocalDate invoiceDate;
    private String referenceNo;
    private String notes;
    private Double totalExcl;
    private Double totalTax;
    private Double totalIncl;
    private List<SalesOrderItemDto> orderItems;
}
