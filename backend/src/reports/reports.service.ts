import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.report.create({ data });
  }

  listForStudent(studentId: string) {
    return this.prisma.report.findMany({
      where: { studentId },
      orderBy: { date: 'desc' },
    });
  }
}
