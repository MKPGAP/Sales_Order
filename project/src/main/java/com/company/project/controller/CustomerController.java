package com.company.project.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.company.project.dto.CustomerDto;
import com.company.project.service.CustomerService;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/customer")
@AllArgsConstructor
public class CustomerController {

    private CustomerService customerService;

    // Build add customer REST API
    @PostMapping // incoming request mapping to this method
    public ResponseEntity<CustomerDto> createCustomer(@RequestBody CustomerDto customerDto) { // let pass customer dto
                                                                                              // as parameter and return
                                                                                              // customer dto - client
                                                                                              // and server
                                                                                              // communication
        CustomerDto savedCustomerDto = customerService.createCustomer(customerDto); // save customer dto to database
        return new ResponseEntity<>(savedCustomerDto, HttpStatus.CREATED); // return customer dto to client
    }

    /* @RequestBody is using for convert json to java object */

    // Build get customer by id REST API

    @GetMapping("{id}") // incoming request mapping to this method
    public ResponseEntity<CustomerDto> getCustomerById(@PathVariable("id") Long customerId) { // let pass customer id as
        // parameter and @PathVariable
        // is using for get customer id
        // from url
        // return customer dto - client and server
        // communication
        CustomerDto customerDto = customerService.getCustomerById(customerId); // get customer dto from database
        return ResponseEntity.ok(customerDto); // return customer dto to client
    }

    // Build get all customers REST API
    @GetMapping // incoming request mapping to this method
    public ResponseEntity<List<CustomerDto>> getAllCustomers() { // let pass customer id as parameter and @PathVariable
                                                                 // is using for get customer id
                                                                 // from url
                                                                 // return customer dto - client and server
                                                                 // communication
        List<CustomerDto> customer = customerService.getAllCustomers(); // get all customers from database
        return ResponseEntity.ok(customer); // return customer dto to client
    }

    // Build update customer REST API
    @PutMapping("{id}") // incoming request mapping to this method and this is annotating method
    public ResponseEntity<CustomerDto> updateCustomer(@PathVariable("id") Long customerId,
            @RequestBody CustomerDto updatedCustomer) { // let pass customer id as
                                                        // parameter and @PathVariable
                                                        // is using for get customer id
                                                        // from url
                                                        // return customer dto - client and server
                                                        // communication
        CustomerDto customerDto = customerService.updateCustomer(customerId, updatedCustomer); // get customer dto from
                                                                                               // database
        return ResponseEntity.ok(customerDto); // return customer dto to client
    }

    // Build delete customer REST API
    @DeleteMapping("{id}") // incoming request mapping to this method and this is annotating method
    public ResponseEntity<String> deleteCustomer(@PathVariable("id") Long customerId) { // let pass customer id as
                                                                                        // parameter and
                                                                                        // @PathVariable
                                                                                        // is using for get
                                                                                        // customer id
                                                                                        // from url
                                                                                        // return customer dto -
                                                                                        // client and server
                                                                                        // communication
        customerService.deleteCustomer(customerId); // get customer dto from database
        return ResponseEntity.ok("Customer deleted successfully."); // return customer dto to client
    }
}