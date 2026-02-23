import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. เปิดประตูให้เพื่อนฝั่ง Frontend ยิง API เข้ามาได้ (แก้ปัญหา CORS Error)
  app.enableCors();

  // 2. ดึงค่า PORT จากไฟล์ .env ถ้าหาไม่เจอให้ใช้ 3000 เป็นค่าสำรอง
  const port = process.env.PORT || 3000;
  
  await app.listen(port);
  console.log(`🚀 ระบบ Booking หลังบ้านรันอยู่ที่พอร์ต: ${port}`);
}
bootstrap();