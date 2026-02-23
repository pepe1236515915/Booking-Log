// src/app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { APP_INTERCEPTOR } from '@nestjs/core'; // <-- 1. นำเข้า APP_INTERCEPTOR
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './rooms/rooms.module';
import { BookingsModule } from './bookings/bookings.module';
import { LogsModule } from './logs/logs.module';
import { LoggingInterceptor } from './logs/logging.interceptor'; // <-- 2. นำเข้าตัว Interceptor ที่เราเพิ่งสร้าง

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/hr-booking-system'),
    RoomsModule,
    BookingsModule,
    LogsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // 3. ติดตั้ง Interceptor ให้ทำงานทั่วทั้งระบบ
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}