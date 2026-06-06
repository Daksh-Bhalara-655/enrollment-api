import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Enrollment,
  EnrollmentDocument,
} from '../enrollments/schemas/enrollment.schema';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course, CourseDocument } from './schemas/course.schema';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
  ) {}

  async create(createCourseDto: CreateCourseDto) {
    // Check for duplicate course title
    const existingCourse = await this.courseModel.findOne({
      title: createCourseDto.title,
    });
    if (existingCourse) {
      throw new BadRequestException('Course with this title already exists.');
    }
    
    const course = new this.courseModel(createCourseDto);
    return course.save();
  }

  async findAll() {
    return this.courseModel.find().sort({ createdAt: -1 });
  }

  async findById(id: string) {
    this.validateObjectId(id, 'course');

    const course = await this.courseModel.findById(id);

    if (!course) {
      throw new NotFoundException('Course not found.');
    }

    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    this.validateObjectId(id, 'course');

    const course = await this.courseModel.findByIdAndUpdate(id, updateCourseDto, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      throw new NotFoundException('Course not found.');
    }

    return course;
  }

  async remove(id: string) {
    this.validateObjectId(id, 'course');

    const course = await this.courseModel.findByIdAndDelete(id);

    if (!course) {
      throw new NotFoundException('Course not found.');
    }

    await this.enrollmentModel.deleteMany({ course: id });

    return {
      message: 'Course deleted successfully.',
    };
  }

  async getCourseStudents(id: string) {
    await this.findById(id);

    const enrollments = await this.enrollmentModel
      .find({ course: id })
      .populate('student')
      .sort({ createdAt: -1 });

    return enrollments.map((enrollment) => enrollment.student);
  }

  private validateObjectId(id: string, resourceName: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ${resourceName} id format.`);
    }
  }
}
