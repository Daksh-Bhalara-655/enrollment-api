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
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CoursesService } from './courses.service';

@ApiTags('Courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create a course' })
  @ApiCreatedResponse({
    description: 'Course created successfully.',
  })
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto);
  }

  @ApiOperation({ summary: 'Get all courses' })
  @ApiOkResponse({
    description: 'Returns all courses.',
  })
  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all students enrolled in a course' })
  @ApiOkResponse({
    description: 'Returns student records for a course.',
  })
  @ApiNotFoundResponse({
    description: 'Course not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Get(':id/students')
  getCourseStudents(@Param('id') id: string) {
    return this.coursesService.getCourseStudents(id);
  }

  @ApiOperation({ summary: 'Get course by id' })
  @ApiOkResponse({
    description: 'Returns a single course.',
  })
  @ApiNotFoundResponse({
    description: 'Course not found.',
  })
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.coursesService.findById(id);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a course by id' })
  @ApiOkResponse({
    description: 'Course updated successfully.',
  })
  @ApiNotFoundResponse({
    description: 'Course not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.coursesService.update(id, updateCourseDto);
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Delete a course by id' })
  @ApiOkResponse({
    description: 'Course deleted successfully.',
  })
  @ApiNotFoundResponse({
    description: 'Course not found.',
  })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.coursesService.remove(id);
  }
}
