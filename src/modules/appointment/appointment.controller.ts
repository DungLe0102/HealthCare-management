import { Controller, Post, Get, Body } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './create-appointment.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
@Controller('appointments')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('appointments')
export class AppointmentController {
    constructor(private readonly appointmentService: AppointmentService) { }

    @Post()
    async create(@Body() body: CreateAppointmentDto) {
        return this.appointmentService.createAppointment(body.patientId, body.doctorId, body.date);
    }

    @Get()
    async findAll() {
        return this.appointmentService.getAllAppointments();
    }
}