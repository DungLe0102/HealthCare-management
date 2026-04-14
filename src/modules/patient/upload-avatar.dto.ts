import { ApiProperty } from '@nestjs/swagger';

export class UploadAvatarDto {
    @ApiProperty({ type: 'string', format: 'binary', description: 'Chọn ảnh đại diện từ máy tính' })
    file: any;
}