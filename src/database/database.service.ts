import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, Result } from 'pg';
import { CreateDatabaseDto } from './dto/create-database.dto';

@Injectable()
export class DatabaseService {
  private readonly pool: Pool;
  constructor(private readonly configService: ConfigService) {
    const urlString = this.configService.get<string>('DATABASE_URL');
    if (!urlString) throw new NotFoundException('Database non trovato');

    this.pool = new Pool({ connectionString: urlString });
  }

  async testConnection() {
    const result = await this.pool.query('SELECT NOW()');
    return result.rows;
  }

  async executeQuery(dto: CreateDatabaseDto) {
    const queryResult = await this.pool.query({
      text: dto.query,
      rowMode: 'array',
    });
    return {
      columns: queryResult.fields,
      rows: queryResult.rows,
      rowsNumber: queryResult.rowCount,
    };
  }
}
