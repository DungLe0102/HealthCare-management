import { Controller, Post, Get, Body } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { CreateDoctorDto } from './create-doctor.dto';

@Controller('doctors')
export class DoctorController {
    constructor(private readonly doctorService: DoctorService) { }

    @Post()
    async create(@Body() body: CreateDoctorDto) {
        return this.doctorService.createDoctor(body);
    }

    @Get()
    async findAll() {
        return this.doctorService.getAllDoctors();
    }
}