import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Enrollment,
  EnrollmentDocument,
} from '../enrollments/schemas/enrollment.schema';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student, StudentDocument } from './schemas/student.schema';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name)
    private readonly studentModel: Model<StudentDocument>,
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
  ) {}

  async create(createStudentDto: CreateStudentDto) {
    const existingStudent = await this.studentModel.findOne({
      email: createStudentDto.email.toLowerCase(),
    });

    if (existingStudent) {
      throw new ConflictException('Student with this email already exists.');
    }

    const student = new this.studentModel({
      ...createStudentDto,
      email: createStudentDto.email.toLowerCase(),
    });

    return student.save();
  }

  async findAll() {
    return this.studentModel.find().sort({ createdAt: -1 });
  }

  async findById(id: string) {
    this.validateObjectId(id, 'student');

    const student = await this.studentModel.findById(id);

    if (!student) {
      throw new NotFoundException('Student not found.');
    }

    return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    this.validateObjectId(id, 'student');

    if (updateStudentDto.email) {
      const emailExists = await this.studentModel.findOne({
        _id: { $ne: id },
        email: updateStudentDto.email.toLowerCase(),
      });

      if (emailExists) {
        throw new ConflictException('Student with this email already exists.');
      }
    }

    const student = await this.studentModel.findByIdAndUpdate(
      id,
      {
        ...updateStudentDto,
        ...(updateStudentDto.email
          ? { email: updateStudentDto.email.toLowerCase() }
          : {}),
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!student) {
      throw new NotFoundException('Student not found.');
    }

    return student;
  }

  async remove(id: string) {
    this.validateObjectId(id, 'student');

    const student = await this.studentModel.findByIdAndDelete(id);

    if (!student) {
      throw new NotFoundException('Student not found.');
    }

    await this.enrollmentModel.deleteMany({ student: id });

    return {
      message: 'Student deleted successfully.',
    };
  }

  async getStudentCourses(id: string) {
    await this.findById(id);

    const enrollments = await this.enrollmentModel
      .find({ student: id })
      .populate('course')
      .sort({ createdAt: -1 });

    return enrollments.map((enrollment) => enrollment.course);
  }

  private validateObjectId(id: string, resourceName: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(
        `Invalid ${resourceName} id format.`,
      );
    }
  }
}
