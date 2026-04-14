import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './patient.entity';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class PatientService {
    constructor(
        @InjectRepository(Patient)
        private readonly patientRepo: Repository<Patient>,
        private readonly cloudinaryService: CloudinaryService,
    ) { }

    // 1. TẠO MỚI
    async createPatient(data: Partial<Patient>) {
        const newPatient = this.patientRepo.create(data);
        return await this.patientRepo.save(newPatient);
    }

    // 2. LẤY DANH SÁCH (Kèm Lịch hẹn & Hóa đơn)
    async getAllPatients() {
        return await this.patientRepo.find({
            relations: ['appointments', 'billings'],
        });
    }

    // 3. CẬP NHẬT (FULL CRUD) - Cái mà hệ thống đang đòi đây!
    async updatePatient(patientId: string, data: Partial<Patient>) {
        const patient = await this.patientRepo.findOne({ where: { patient_id: patientId } });
        if (!patient) throw new NotFoundException('Bệnh nhân không tồn tại!');

        Object.assign(patient, data);
        return await this.patientRepo.save(patient);
    }

    // 4. XÓA MỀM
    async removePatient(patientId: string) {
        const patient = await this.patientRepo.findOne({ where: { patient_id: patientId } });
        if (!patient) throw new NotFoundException('Không tìm thấy bệnh nhân với ID này!');

        await this.patientRepo.softRemove(patient);
        return { message: 'Đã đưa hồ sơ bệnh nhân vào thùng rác an toàn!' };
    }

    // 5. UPLOAD ẢNH ĐẠI DIỆN LÊN MÂY
    async uploadAvatar(patientId: string, file: Express.Multer.File) {
        const patient = await this.patientRepo.findOne({ where: { patient_id: patientId } });
        if (!patient) throw new NotFoundException('Không tìm thấy bệnh nhân để cập nhật ảnh!');

        const result = await this.cloudinaryService.uploadImage(file);

        patient.avatar_url = result.secure_url;
        await this.patientRepo.save(patient);

        return {
            message: 'Cập nhật ảnh đại diện thành công!',
            avatar_url: patient.avatar_url
        };
    }
}