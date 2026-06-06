import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateAdminDto } from './dto/create-admin.dto';
import { Admin, AdminDocument } from './schemas/admin.schema';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
  ) {}

  async register(createAdminDto: CreateAdminDto) {
    const existingAdmin = await this.adminModel.findOne({
      email: createAdminDto.email.toLowerCase(),
    });

    if (existingAdmin) {
      throw new ConflictException('Admin with this email already exists.');
    }

    const hashedPassword = await bcrypt.hash(createAdminDto.password, 10);

    const admin = new this.adminModel({
      ...createAdminDto,
      email: createAdminDto.email.toLowerCase(),
      password: hashedPassword,
    });

    const savedAdmin = await admin.save();

    return {
      message: 'Admin registered successfully.',
      admin: {
        id: savedAdmin.id,
        name: savedAdmin.name,
        email: savedAdmin.email,
      },
    };
  }

  async findByEmailWithPassword(email: string) {
    return this.adminModel
      .findOne({ email: email.toLowerCase() })
      .select('+password');
  }

  async findById(id: string) {
    return this.adminModel.findById(id);
  }
}
