import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DatabaseService } from './database.service';
import { CreateDatabaseDto } from './dto/create-database.dto';
import { UpdateDatabaseDto } from './dto/update-database.dto';

@Controller('database')
export class DatabaseController {
  constructor(private readonly databaseService: DatabaseService) {}

  @Get('get')
  test() {
    return this.databaseService.testConnection();
  }

  @Post('executeQuery')
  executeQuery(@Body() dto: CreateDatabaseDto) {
    return this.databaseService.executeQuery(dto);
  }
}
