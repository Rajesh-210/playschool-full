import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  create(@Body() body: any) {
    const payload = {
      ...body,
      date: body.date ? new Date(body.date) : new Date(),
    };
    return this.reportsService.create(payload);
  }

  @Get('student/:studentId')
  listForStudent(@Param('studentId') studentId: string) {
    return this.reportsService.listForStudent(studentId);
  }
}
