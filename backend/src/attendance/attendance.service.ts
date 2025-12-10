import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  checkIn(studentId: string, method: string) {
    return this.prisma.attendance.create({
      data: {
        studentId,
        method,
        checkIn: new Date(),
      },
    });
  }

  checkOut(id: string) {
    return this.prisma.attendance.update({
      where: { id },
      data: { checkOut: new Date() },
    });
  }

  listForDate(date: string) {
    const d = new Date(date);
    const next = new Date(d);
    next.setDate(next.getDate() + 1);
    return this.prisma.attendance.findMany({
      where: {
        createdAt: {
          gte: d,
          lt: next,
        },
      },
      include: { student: true },
    });
  }
}
