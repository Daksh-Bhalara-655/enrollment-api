import { Controller, Get, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AppService } from './app.service';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@ApiTags('Dashboard')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: 'API health check' })
  @ApiOkResponse({
    description: 'Returns a simple API health response.',
  })
  @Get()
  getHealth() {
    return this.appService.getHealth();
  }

  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get dashboard totals' })
  @ApiOkResponse({
    description: 'Returns summary counts for students, courses, and enrollments.',
  })
  @UseGuards(JwtAuthGuard)
  @Get('dashboard')
  getDashboard() {
    return this.appService.getDashboard();
  }
}
