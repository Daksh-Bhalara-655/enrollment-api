import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Course } from '../../courses/schemas/course.schema';
import { Student } from '../../students/schemas/student.schema';

export type EnrollmentDocument = HydratedDocument<Enrollment>;

@Schema({
  timestamps: true,
  versionKey: false,
})
export class Enrollment {
  @Prop({
    type: Types.ObjectId,
    ref: Student.name,
    required: true,
  })
  student!: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Course.name,
    required: true,
  })
  course!: Types.ObjectId;

  @Prop({
    default: Date.now,
  })
  enrolledAt!: Date;
}

export const EnrollmentSchema = SchemaFactory.createForClass(Enrollment);

EnrollmentSchema.index(
  {
    student: 1,
    course: 1,
  },
  {
    unique: true,
  },
);
