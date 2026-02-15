package com.company.project.service;

import java.util.List;
import com.company.project.dto.CustomerDto;

public interface CustomerService {
    CustomerDto createCustomer(CustomerDto customerDto);//

    CustomerDto getCustomerById(Long customerId); //get customer by Id
 
    List<CustomerDto> getAllCustomers(); // get all customers from database

    List<CustomerDto> getAllCustomers(String name); // get all customers from database by name

    CustomerDto updateCustomer(Long customerId, CustomerDto updatedCustomer); // update customer in database

    void deleteCustomer(Long customerId); // delete customer from database
}
