import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// นำเข้า Module ต่างๆ ของเรา
import { BookingsModule } from './bookings/bookings.module';
import { RoomsModule } from './rooms/rooms.module';
import { LogsModule } from './logs/logs.module'; // <-- 1. นำเข้า LogsModule ตรงนี้

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),
    
    // ลงทะเบียนระบบย่อยทั้งหมดที่นี่
    BookingsModule,
    RoomsModule,
    LogsModule, // <-- 2. ต้องมีชื่อนี้ใน array imports ด้วย ระบบถึงจะรู้จัก /logs ครับ!
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}