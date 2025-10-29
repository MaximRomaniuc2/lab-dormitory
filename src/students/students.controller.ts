import { Controller, Get, Param, Query, Post, Body, Patch, Delete, ParseIntPipe } from '@nestjs/common';
import { StudentsService } from './students.service';
import type { Stu } from './students.service';
import { CreateStuDto } from './dto/create-student.dto';
import { UpdateStuDto } from './dto/update-student.dto';
import { UpperPipe } from '../pipes/uppercase.pipe';

@Controller('students')
export class StudentsController {
  constructor(private readonly sSrv: StudentsService) {}

  @Get('list')
  all(): Stu[] { return this.sSrv.all(); }

  @Get('details/:id')
  get(@Param('id', ParseIntPipe) id: number): Stu { return this.sSrv.get(id); }

  @Get('search')
  search(@Query('name', UpperPipe) name?: string): Stu[] { return this.sSrv.search(name); }

  @Post('create')
  create(@Body() dto: CreateStuDto): Stu { return this.sSrv.create(dto); }

  @Patch('update/:id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStuDto): Stu { return this.sSrv.update(id, dto); }

  @Delete('remove/:id')
  remove(@Param('id', ParseIntPipe) id: number): void { return this.sSrv.remove(id); }
}
