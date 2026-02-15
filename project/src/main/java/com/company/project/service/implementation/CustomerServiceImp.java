package com.company.project.service.implementation;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.company.project.config.ResourceNotFoundException;
import com.company.project.dto.CustomerDto;
import com.company.project.entity.Customer;
import com.company.project.mapper.CustomerMapper;
import com.company.project.repository.CustomerRepository;
import com.company.project.service.CustomerService;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CustomerServiceImp implements CustomerService {

    private CustomerRepository customerRepository;

    @Override
    public CustomerDto createCustomer(CustomerDto customerDto) {
        Customer customer = CustomerMapper.mapToCustomer(customerDto); // convert customer dto to customer entity
        Customer savedCustomer = customerRepository.save(customer); // save customer entity to database
        return CustomerMapper.mapToCustomerDto(savedCustomer); // convert customer entity to customer dto
    }

    @Override
    public CustomerDto getCustomerById(Long customerId) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        return CustomerMapper.mapToCustomerDto(customer);
    }

    @Override
    public List<CustomerDto> getAllCustomers() {
        List<Customer> customers = customerRepository.findAll(); // get all customers from database - convert to list
        return customers.stream().map(customer -> CustomerMapper.mapToCustomerDto(customer))
                .collect(Collectors.toList()); // convert to list basically map is used for convert one type to another
                                               // type
    }

    @Override
    public CustomerDto updateCustomer(Long customerId, CustomerDto updatedCustomer) {

        Customer customer = customerRepository.findById(customerId).orElseThrow(
                () -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        customer.setName(updatedCustomer.getName());
        customer.setAddress1(updatedCustomer.getAddress1());
        customer.setAddress2(updatedCustomer.getAddress2());
        customer.setAddress3(updatedCustomer.getAddress3());
        customer.setSuburb(updatedCustomer.getSuburb());
        customer.setState(updatedCustomer.getState());
        customer.setPostCode(updatedCustomer.getPostCode());

        Customer updatedCustomerObj = customerRepository.save(customer);
        return CustomerMapper.mapToCustomerDto(updatedCustomerObj);
    }

    @Override
    public void deleteCustomer(Long customerId) {
        Customer customer = customerRepository.findById(customerId).orElseThrow(
                () -> new ResourceNotFoundException("Customer not found with id: " + customerId));
        customerRepository.delete(customer);
    }

    @Override
    public List<CustomerDto> getAllCustomers(String name) {
        throw new UnsupportedOperationException("Unimplemented method 'getAllCustomers'");
    }

}
