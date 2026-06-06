import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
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
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentsService } from './students.service';

@ApiTags('Students')
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @ApiOperation({ summary: 'Register a new student' })
  @ApiCreatedResponse({
    description: 'Student registered successfully.',
  })
  @ApiConflictResponse({
    description: 'Student with this email already exists.',
  })
  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all students' })
  @ApiOkResponse({
    description: 'Returns all registered students.',
  })
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all enrolled courses for a student' })
  @ApiOkResponse({
    description: 'Returns all courses linked to the student via enrollments.',
  })
  @ApiNotFoundResponse({
    description: 'Student not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Get(':id/courses')
  getStudentCourses(@Param('id') id: string) {
    return this.studentsService.getStudentCourses(id);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get a student by id' })
  @ApiOkResponse({
    description: 'Returns the student record.',
  })
  @ApiNotFoundResponse({
    description: 'Student not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.studentsService.findById(id);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a student by id' })
  @ApiOkResponse({
    description: 'Student updated successfully.',
  })
  @ApiNotFoundResponse({
    description: 'Student not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return this.studentsService.update(id, updateStudentDto);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Delete a student by id' })
  @ApiOkResponse({
    description: 'Student deleted successfully.',
  })
  @ApiNotFoundResponse({
    description: 'Student not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(id);
  }
}
