import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from './inventory.entity';

@Injectable()
export class InventoryService {
    constructor(
        @InjectRepository(Inventory)
        private readonly inventoryRepo: Repository<Inventory>,
    ) { }

    async createItem(data: Partial<Inventory>) {
        const newItem = this.inventoryRepo.create(data);
        return await this.inventoryRepo.save(newItem);
    }

    async getAllItems() {
        return await this.inventoryRepo.find();
    }
}