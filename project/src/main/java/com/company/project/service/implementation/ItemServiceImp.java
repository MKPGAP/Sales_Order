package com.company.project.service.implementation;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.company.project.config.ResourceNotFoundException;
import com.company.project.dto.ItemDto;
import com.company.project.entity.Item;
import com.company.project.mapper.ItemMapper;
import com.company.project.repository.ItemRepository;
import com.company.project.service.ItemService;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ItemServiceImp implements ItemService {

    private ItemRepository itemRepository;

    @Override
    public ItemDto createItem(ItemDto itemDto) {
        Item item = ItemMapper.mapToItem(itemDto);
        Item savedItem = itemRepository.save(item);
        return ItemMapper.mapToItemDto(savedItem);
    }

    @Override
    public ItemDto getItemById(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found with id: " + itemId));
        return ItemMapper.mapToItemDto(item);
    }

    @Override
    public List<ItemDto> getAllItems() {
        List<Item> items = itemRepository.findAll();
        return items.stream().map(ItemMapper::mapToItemDto)
                .collect(Collectors.toList());
    }

    @Override
    public ItemDto updateItem(Long itemId, ItemDto updatedItem) {
        Item item = itemRepository.findById(itemId).orElseThrow(
                () -> new ResourceNotFoundException("Item not found with id: " + itemId));
        item.setItemCode(updatedItem.getItemCode());
        item.setDescription(updatedItem.getDescription());
        item.setPrice(updatedItem.getPrice());

        Item updatedItemObj = itemRepository.save(item);
        return ItemMapper.mapToItemDto(updatedItemObj);
    }

    @Override
    public void deleteItem(Long itemId) {
        Item item = itemRepository.findById(itemId).orElseThrow(
                () -> new ResourceNotFoundException("Item not found with id: " + itemId));
        itemRepository.delete(item);
    }
}
