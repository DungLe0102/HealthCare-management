import { Controller, Post, Get, Body } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './create-inventory.dto';

@Controller('inventories')
export class InventoryController {
    constructor(private readonly inventoryService: InventoryService) { }

    @Post()
    async create(@Body() body: CreateInventoryDto) {
        return this.inventoryService.createItem(body);
    }

    @Get()
    async findAll() {
        return this.inventoryService.getAllItems();
    }
}