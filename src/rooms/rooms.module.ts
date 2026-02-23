// src/rooms/rooms.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoomsService } from './rooms.service';
import { RoomsController } from './rooms.controller'; // <-- เช็คตัวสะกดตรงนี้
import { Room, RoomSchema } from './schemas/room.schema';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Room.name, schema: RoomSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  controllers: [RoomsController], // <-- เช็คว่าชื่อตรงกับที่ export มาไหม
  providers: [RoomsService],
})
export class RoomsModule {}