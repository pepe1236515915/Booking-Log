import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
  ) {}

  // 1. ฟังก์ชันสร้างการจอง (พร้อมระบบเช็คเวลาชนกัน)
  async create(createBookingDto: CreateBookingDto) {
    const { roomId, startTime, endTime } = createBookingDto;
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (start >= end) {
      throw new BadRequestException('เวลาเริ่มต้นต้องมาก่อนเวลาสิ้นสุดครับ');
    }

    const conflictingBooking = await this.bookingModel.findOne({
      roomId: roomId,
      status: { $ne: 'CANCELLED' }, 
      $or: [
        {
          startTime: { $lt: end },
          endTime: { $gt: start }
        }
      ]
    });

    if (conflictingBooking) {
      throw new BadRequestException('ห้องประชุมนี้ถูกจองแล้วในช่วงเวลาดังกล่าวครับ');
    }

    const newBooking = new this.bookingModel(createBookingDto);
    return await newBooking.save();
  }

  // 2. ฟังก์ชันดึงข้อมูล (รองรับการค้นหาตามห้องและวันที่)
  async findAll(roomId?: string, date?: string) {
    const filter: any = {};

    if (roomId) {
      filter.roomId = roomId;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setUTCHours(0, 0, 0, 0);

      const endDate = new Date(date);
      endDate.setUTCHours(23, 59, 59, 999);

      filter.$or = [
        { startTime: { $gte: startDate, $lte: endDate } },
        { endTime: { $gte: startDate, $lte: endDate } }
      ];
    }

    return await this.bookingModel.find(filter).exec();
  }

  // 3. ฟังก์ชันยกเลิกการจอง (PATCH)
  async cancelBooking(id: string) {
    const result = await this.bookingModel.findByIdAndUpdate(
      id,
      { status: 'CANCELLED' },
      { new: true }
    );

    if (!result) {
      throw new NotFoundException(`ไม่พบรหัสการจอง ID: ${id} ครับ`);
    }

    return result;
  }
} 