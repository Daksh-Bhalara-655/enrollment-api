import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Course, CourseDocument } from '../courses/schemas/course.schema';
import { EnrollStudentDto } from './dto/enroll-student.dto';
import { Enrollment, EnrollmentDocument } from './schemas/enrollment.schema';
import { Student, StudentDocument } from '../students/schemas/student.schema';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
    @InjectModel(Student.name)
    private readonly studentModel: Model<StudentDocument>,
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
  ) {}

  async enrollStudent(enrollStudentDto: EnrollStudentDto) {
    const student = await this.studentModel.findById(enrollStudentDto.student);

    if (!student) {
      throw new NotFoundException('Student not found.');
    }

    const course = await this.courseModel.findById(enrollStudentDto.course);

    if (!course) {
      throw new NotFoundException('Course not found.');
    }

    const existingEnrollment = await this.enrollmentModel.findOne({
      student: enrollStudentDto.student,
      course: enrollStudentDto.course,
    });

    if (existingEnrollment) {
      throw new ConflictException(
        'Student is already enrolled in this course.',
      );
    }

    const currentEnrollmentCount = await this.enrollmentModel.countDocuments({
      course: enrollStudentDto.course,
    });

    if (currentEnrollmentCount >= course.maxCapacity) {
      throw new BadRequestException('Course capacity is full.');
    }

    try {
      const enrollment = await this.enrollmentModel.create({
        student: enrollStudentDto.student,
        course: enrollStudentDto.course,
      });

      return await this.enrollmentModel
        .findById(enrollment.id)
        .populate('student')
        .populate('course');
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException(
          'Student is already enrolled in this course.',
        );
      }

      throw error;
    }
  }

  async findAll() {
    return this.enrollmentModel
      .find()
      .populate('student')
      .populate('course')
      .sort({ createdAt: -1 });
  }

  async findById(id: string) {
    this.validateObjectId(id);

    const enrollment = await this.enrollmentModel
      .findById(id)
      .populate('student')
      .populate('course');

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found.');
    }

    return enrollment;
  }

  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid enrollment id format.');
    }
  }
}
