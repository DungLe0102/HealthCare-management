import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  // Khởi tạo app NestJS
  const app = await NestFactory.create(AppModule);

  // Bật Validation Global để tự động check dữ liệu đầu vào của API
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Healthcare System API')
    .setDescription('Tài liệu API quản lý Y tế: Bệnh nhân, Bác sĩ, Lịch hẹn, Kho, Hóa đơn.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  // In log ra console cho ngầu
  console.log(` ${port}`);
  console.log(` http://localhost:${port}/api`);
}

bootstrap();