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

import com.company.project.dto.ItemDto;
import com.company.project.service.ItemService;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/item")
@AllArgsConstructor
public class ItemController {

    private ItemService itemService;

    @PostMapping
    public ResponseEntity<ItemDto> createItem(@RequestBody ItemDto itemDto) {
        ItemDto savedItem = itemService.createItem(itemDto);
        return new ResponseEntity<>(savedItem, HttpStatus.CREATED);
    }

    @GetMapping("{id}")
    public ResponseEntity<ItemDto> getItemById(@PathVariable("id") Long itemId) {
        ItemDto itemDto = itemService.getItemById(itemId);
        return ResponseEntity.ok(itemDto);
    }

    @GetMapping
    public ResponseEntity<List<ItemDto>> getAllItems() {
        List<ItemDto> items = itemService.getAllItems();
        return ResponseEntity.ok(items);
    }

    // Build update customer REST API
    @PutMapping("{id}") // incoming request mapping to this method and this is annotating method
    public ResponseEntity<ItemDto> updateItem(@PathVariable("id") Long itemId,
            @RequestBody ItemDto updatedItem) { // let pass customer id as
        ItemDto itemDto = itemService.updateItem(itemId, updatedItem); // get customer dto from
                                                                       // database
        return ResponseEntity.ok(itemDto); // return customer dto to client
    }

    // Build delete customer REST API
    @DeleteMapping("{id}") // incoming request mapping to this method and this is annotating method
    public ResponseEntity<String> deleteItem(@PathVariable("id") Long itemId) {
        itemService.deleteItem(itemId); // get customer dto from database
        return ResponseEntity.ok("Item deleted successfully."); // return customer dto to client
    }
}
