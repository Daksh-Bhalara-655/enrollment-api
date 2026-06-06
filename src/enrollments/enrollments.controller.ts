import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { EnrollStudentDto } from './dto/enroll-student.dto';
import { EnrollmentsService } from './enrollments.service';

@ApiTags('Enrollments')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @ApiOperation({ summary: 'Enroll a student into a course' })
  @ApiCreatedResponse({
    description: 'Student enrolled successfully.',
  })
  @ApiConflictResponse({
    description: 'Student is already enrolled in this course.',
  })
  @Post()
  enrollStudent(@Body() enrollStudentDto: EnrollStudentDto) {
    return this.enrollmentsService.enrollStudent(enrollStudentDto);
  }

  @ApiOperation({ summary: 'Get all enrollments' })
  @ApiOkResponse({
    description: 'Returns all enrollments with populated student and course.',
  })
  @Get()
  findAll() {
    return this.enrollmentsService.findAll();
  }

  @ApiOperation({ summary: 'Get enrollment by id' })
  @ApiOkResponse({
    description: 'Returns a single enrollment with populated references.',
  })
  @ApiNotFoundResponse({
    description: 'Enrollment not found.',
  })
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.enrollmentsService.findById(id);
  }
}
