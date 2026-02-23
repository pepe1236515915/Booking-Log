import { ValidationPipe } from '@nestjs/common'; // <-- 1. นำเข้า ValidationPipe
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 2. เพิ่มโค้ดบล็อกนี้ เพื่อเปิดสวิตช์ด่านตรวจทั่วทั้งโปรเจกต์
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // ตัวนี้จะช่วยลบข้อมูลแปลกปลอมที่แอบส่งมานอกเหนือจากที่ DTO กำหนดไว้
  }));

  await app.listen(3000);
}
bootstrap();