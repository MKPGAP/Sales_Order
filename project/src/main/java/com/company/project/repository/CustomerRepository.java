package com.company.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.company.project.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

}
