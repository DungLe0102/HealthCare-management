import {
    Controller,
    Get,
    Post,
    Put, // <-- Đã bổ sung import Put ở đây
    Delete,
    Body,
    Param,
    UseInterceptors,
    UploadedFile,
    ParseUUIDPipe
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiConsumes, ApiBody, ApiOperation } from '@nestjs/swagger';
import { PatientService } from './patient.service';
import { CreatePatientDto } from './create-patient.dto'; // Đảm bảo đường dẫn này đúng
import { UploadAvatarDto } from './upload-avatar.dto'; // Đảm bảo đường dẫn này đúng

@ApiTags('Patients - Quản lý hồ sơ Bệnh nhân')
@ApiBearerAuth()
@Controller('patients')
export class PatientController {
    constructor(private readonly patientService: PatientService) { }

    @Post()
    @ApiOperation({ summary: 'Tạo hồ sơ bệnh nhân mới' })
    async create(@Body() body: CreatePatientDto) {
        return this.patientService.createPatient(body);
    }

    @Get()
    @ApiOperation({ summary: 'Lấy danh sách tất cả bệnh nhân' })
    async findAll() {
        return this.patientService.getAllPatients();
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Xóa mềm hồ sơ bệnh nhân (Cho vào thùng rác)' })
    async remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.patientService.removePatient(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Cập nhật thông tin bệnh nhân (Full CRUD)' })
    async update(@Param('id', ParseUUIDPipe) id: string, @Body() body: any) {
        return this.patientService.updatePatient(id, body);
    }

    @Post(':id/avatar')
    @ApiOperation({ summary: 'Tải lên ảnh đại diện (Đẩy thẳng lên Cloudinary)' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({ type: UploadAvatarDto })
    @UseInterceptors(FileInterceptor('file'))
    async uploadAvatar(
        @Param('id', ParseUUIDPipe) id: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        return this.patientService.uploadAvatar(id, file);
    }
}