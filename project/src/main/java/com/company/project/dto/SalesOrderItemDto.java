package com.company.project.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SalesOrderItemDto {
    private Long id;
    private Long itemId;
    private String itemCode; // read-only, populated on GET
    private String description; // read-only, populated on GET
    private String note;
    private Integer quantity;
    private Double price;
    private Double taxRate;
    private Double exclAmount;
    private Double taxAmount;
    private Double inclAmount;
}
