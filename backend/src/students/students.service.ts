import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StudentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.student.create({ data });
  }

  findAll() {
    return this.prisma.student.findMany({ include: { parent: true } });
  }

  findOne(id: string) {
    return this.prisma.student.findUnique({
      where: { id },
      include: { parent: true, reports: true, attendance: true },
    });
  }
}
