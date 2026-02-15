package com.company.project.service.implementation;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.company.project.config.ResourceNotFoundException;
import com.company.project.dto.SalesOrderDto;
import com.company.project.dto.SalesOrderItemDto;
import com.company.project.entity.Customer;
import com.company.project.entity.Item;
import com.company.project.entity.SalesOrder;
import com.company.project.entity.SalesOrderItem;
import com.company.project.mapper.SalesOrderMapper;
import com.company.project.repository.CustomerRepository;
import com.company.project.repository.ItemRepository;
import com.company.project.repository.SalesOrderRepository;
import com.company.project.service.SalesOrderService;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SalesOrderServiceImp implements SalesOrderService {

    private SalesOrderRepository salesOrderRepository;
    private CustomerRepository customerRepository;
    private ItemRepository itemRepository;

    @Override
    @Transactional
    public SalesOrderDto createSalesOrder(SalesOrderDto dto) {
        // Fetch the customer
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Customer not found with id: " + dto.getCustomerId()));

        // Build the SalesOrder entity
        SalesOrder order = new SalesOrder();
        order.setCustomer(customer);
        order.setInvoiceNo(dto.getInvoiceNo());
        order.setInvoiceDate(dto.getInvoiceDate());
        order.setReferenceNo(dto.getReferenceNo());
        order.setNotes(dto.getNotes());

        // Build order items
        List<SalesOrderItem> orderItems = new ArrayList<>();
        double totalExcl = 0;
        double totalTax = 0;

        if (dto.getOrderItems() != null) {
            for (SalesOrderItemDto itemDto : dto.getOrderItems()) {
                Item item = itemRepository.findById(itemDto.getItemId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Item not found with id: " + itemDto.getItemId()));

                SalesOrderItem orderItem = new SalesOrderItem();
                orderItem.setSalesOrder(order);
                orderItem.setItem(item);
                orderItem.setNote(itemDto.getNote());
                orderItem.setQuantity(itemDto.getQuantity());
                orderItem.setPrice(itemDto.getPrice());
                orderItem.setTaxRate(itemDto.getTaxRate());

                // Calculate amounts
                double excl = itemDto.getQuantity() * itemDto.getPrice();
                double tax = excl * itemDto.getTaxRate() / 100;
                double incl = excl + tax;

                orderItem.setExclAmount(excl);
                orderItem.setTaxAmount(tax);
                orderItem.setInclAmount(incl);

                totalExcl += excl;
                totalTax += tax;

                orderItems.add(orderItem);
            }
        }

        order.setOrderItems(orderItems);
        order.setTotalExcl(totalExcl);
        order.setTotalTax(totalTax);
        order.setTotalIncl(totalExcl + totalTax);

        SalesOrder savedOrder = salesOrderRepository.save(order);
        return SalesOrderMapper.mapToSalesOrderDto(savedOrder);
    }

    @Override
    public SalesOrderDto getSalesOrderById(Long orderId) {
        SalesOrder order = salesOrderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Sales order not found with id: " + orderId));
        return SalesOrderMapper.mapToSalesOrderDto(order);
    }

    @Override
    @Transactional
    public SalesOrderDto updateSalesOrder(Long orderId, SalesOrderDto dto) {
        // Fetch existing order
        SalesOrder order = salesOrderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Sales order not found with id: " + orderId));

        // Fetch customer
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Customer not found with id: " + dto.getCustomerId()));

        order.setCustomer(customer);
        order.setInvoiceNo(dto.getInvoiceNo());
        order.setInvoiceDate(dto.getInvoiceDate());
        order.setReferenceNo(dto.getReferenceNo());
        order.setNotes(dto.getNotes());

        // Clear existing items and rebuild
        // Orphan removal will handle database cleanup for removed items
        order.getOrderItems().clear();

        double totalExcl = 0;
        double totalTax = 0;

        if (dto.getOrderItems() != null) {
            for (SalesOrderItemDto itemDto : dto.getOrderItems()) {
                Item item = itemRepository.findById(itemDto.getItemId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Item not found with id: " + itemDto.getItemId()));

                SalesOrderItem orderItem = new SalesOrderItem();
                orderItem.setSalesOrder(order);
                orderItem.setItem(item);
                orderItem.setNote(itemDto.getNote());
                orderItem.setQuantity(itemDto.getQuantity());
                orderItem.setPrice(itemDto.getPrice());
                orderItem.setTaxRate(itemDto.getTaxRate());

                // Calculate amounts
                double excl = itemDto.getQuantity() * itemDto.getPrice();
                double tax = excl * itemDto.getTaxRate() / 100;
                double incl = excl + tax;

                orderItem.setExclAmount(excl);
                orderItem.setTaxAmount(tax);
                orderItem.setInclAmount(incl);

                totalExcl += excl;
                totalTax += tax;

                order.getOrderItems().add(orderItem);
            }
        }

        order.setTotalExcl(totalExcl);
        order.setTotalTax(totalTax);
        order.setTotalIncl(totalExcl + totalTax);

        SalesOrder updatedOrder = salesOrderRepository.save(order);
        return SalesOrderMapper.mapToSalesOrderDto(updatedOrder);
    }

    @Override
    public List<SalesOrderDto> getAllSalesOrders() {
        List<SalesOrder> orders = salesOrderRepository.findAll();
        return orders.stream()
                .map(SalesOrderMapper::mapToSalesOrderDto)
                .collect(Collectors.toList());
    }
}
