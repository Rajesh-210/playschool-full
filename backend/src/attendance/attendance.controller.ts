import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('checkin')
  checkIn(@Body() body: { studentId: string; method?: string }) {
    return this.attendanceService.checkIn(body.studentId, body.method || 'manual');
  }

  @Post('checkout/:id')
  checkOut(@Param('id') id: string) {
    return this.attendanceService.checkOut(id);
  }

  @Get()
  list(@Body('date') date?: string) {
    const d = date || new Date().toISOString().substring(0, 10);
    return this.attendanceService.listForDate(d);
  }
}
