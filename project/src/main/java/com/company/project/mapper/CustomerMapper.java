package com.company.project.mapper;

import com.company.project.dto.CustomerDto;
import com.company.project.entity.Customer;

public class CustomerMapper {
    public static CustomerDto mapToCustomerDto(Customer customer) { // let pass cusotmer entity as parameter and return
                                                                    // customer dto - client and server communication
        return new CustomerDto(
                customer.getId(),
                customer.getName(),
                customer.getAddress1(),
                customer.getAddress2(),
                customer.getAddress3(),
                customer.getSuburb(),
                customer.getState(),
                customer.getPostCode());
    }

    public static Customer mapToCustomer(CustomerDto customerDto) { // let pass customer dto as parameter and return
                                                                    // customer entity - client and server communication
        return new Customer(
                customerDto.getId(),
                customerDto.getName(),
                customerDto.getAddress1(),
                customerDto.getAddress2(),
                customerDto.getAddress3(),
                customerDto.getSuburb(),
                customerDto.getState(),
                customerDto.getPostCode(), null);
    }
}
