package com.company.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.company.project.entity.Item;

public interface ItemRepository extends JpaRepository<Item, Long> {
}
