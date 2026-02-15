package com.company.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.company.project.entity.SalesOrder;

public interface SalesOrderRepository extends JpaRepository<SalesOrder, Long> {
}
