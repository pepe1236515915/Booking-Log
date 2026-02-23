// src/bookings/bookings.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking, BookingSchema } from './schemas/booking.schema'; // <-- นำเข้า Schema ที่เราสร้างไว้

@Module({
  imports: [
    // บอก NestJS ให้รู้จักและสร้าง Table (Collection) ที่ชื่อว่า Booking
    MongooseModule.forFeature([{ name: Booking.name, schema: BookingSchema }]),
  ],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}