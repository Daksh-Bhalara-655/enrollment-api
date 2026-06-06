import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from './courses/schemas/course.schema';
import {
  Enrollment,
  EnrollmentDocument,
} from './enrollments/schemas/enrollment.schema';
import { Student, StudentDocument } from './students/schemas/student.schema';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(Student.name)
    private readonly studentModel: Model<StudentDocument>,
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
  ) {}

  getHealth() {
    return {
      message: 'College Course Enrollment API is running.',
      documentation: '/api',
    };
  }

  async getDashboard() {
    const [totalStudents, totalCourses, totalEnrollments] = await Promise.all([
      this.studentModel.countDocuments(),
      this.courseModel.countDocuments(),
      this.enrollmentModel.countDocuments(),
    ]);

    return {
      totalStudents,
      totalCourses,
      totalEnrollments,
    };
  }
}
