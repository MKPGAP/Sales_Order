package com.company.project.service;

import java.util.List;
import com.company.project.dto.ItemDto;

public interface ItemService {
    ItemDto createItem(ItemDto itemDto);

    ItemDto getItemById(Long itemId);

    List<ItemDto> getAllItems();

    ItemDto updateItem(Long itemId, ItemDto updatedItem);

    void deleteItem(Long itemId);
}
