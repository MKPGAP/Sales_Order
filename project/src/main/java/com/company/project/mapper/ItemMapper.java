package com.company.project.mapper;

import com.company.project.dto.ItemDto;
import com.company.project.entity.Item;

public class ItemMapper {

    public static ItemDto mapToItemDto(Item item) {
        return new ItemDto(
                item.getId(),
                item.getItemCode(),
                item.getDescription(),
                item.getPrice());
    }

    public static Item mapToItem(ItemDto itemDto) {
        return new Item(
                itemDto.getId(),
                itemDto.getItemCode(),
                itemDto.getDescription(),
                itemDto.getPrice());
    }
}
