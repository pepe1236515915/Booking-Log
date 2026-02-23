import { Controller, Get, Post, Body, Patch, Param, Query } from '@nestjs/common'; // <-- 1. เพิ่ม Query ตรงนี้
import { BookingsService } from './bookings.service';
// 1. นำเข้าไฟล์ DTO ที่เราเพิ่งสร้าง
import { CreateBookingDto } from './dto/create-booking.dto'; 

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  // 2. เปลี่ยนตรงนี้จาก any ให้เป็น CreateBookingDto
  async create(@Body() createBookingDto: CreateBookingDto) { 
    return this.bookingsService.create(createBookingDto);
  }

  @Get()
  // 3. แก้ไข findAll ให้รับค่า Query สำหรับการค้นหา
  async findAll(
    @Query('roomId') roomId?: string,
    @Query('date') date?: string,
  ) {
    return this.bookingsService.findAll(roomId, date);
  }

  @Patch(':id/cancel')
  async cancel(@Param('id') id: string) {
    return this.bookingsService.cancelBooking(id);
  }
}