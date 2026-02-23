import { IsMongoId, IsString, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateBookingDto {
  // กฎ: ต้องเป็นไอดีของ MongoDB และห้ามเป็นค่าว่าง
  @IsMongoId({ message: 'roomId ต้องเป็นรหัสของ MongoDB เท่านั้น' })
  @IsNotEmpty({ message: 'ห้ามปล่อยว่าง roomId' })
  roomId: string;

  // กฎ: ต้องเป็นไอดีของ MongoDB และห้ามเป็นค่าว่าง
  @IsMongoId({ message: 'userId ต้องเป็นรหัสของ MongoDB เท่านั้น' })
  @IsNotEmpty({ message: 'ห้ามปล่อยว่าง userId' })
  userId: string;

  // กฎ: ต้องเป็นตัวหนังสือ และห้ามเป็นค่าว่าง
  @IsString({ message: 'title ต้องเป็นตัวหนังสือ' })
  @IsNotEmpty({ message: 'กรุณาระบุหัวข้อการประชุม' })
  title: string;

  // กฎ: ต้องเป็นรูปแบบวันที่และเวลา (เช่น 2026-03-01T10:00:00Z)
  @IsDateString({}, { message: 'startTime ต้องเป็นรูปแบบวันที่และเวลาที่ถูกต้อง' })
  @IsNotEmpty({ message: 'กรุณาระบุเวลาเริ่มประชุม' })
  startTime: string;

  @IsDateString({}, { message: 'endTime ต้องเป็นรูปแบบวันที่และเวลาที่ถูกต้อง' })
  @IsNotEmpty({ message: 'กรุณาระบุเวลาสิ้นสุดการประชุม' })
  endTime: string;
}