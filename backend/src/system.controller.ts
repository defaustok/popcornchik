import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TorrentsService } from './torrents/torrents.service';

@ApiTags('System')
@Controller('api/system')
export class SystemController {
  constructor(private readonly torrents: TorrentsService) {}

  @Get('health')
  @ApiOperation({
    summary: 'System health check',
    description: 'Returns the current health status of the system',
  })
  @ApiResponse({
    status: 200,
    description: 'System health status',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'healthy' },
        timestamp: {
          type: 'string',
          format: 'date-time',
          example: '2023-01-01T00:00:00.000Z',
        },
      },
    },
  })
  health() {
    return this.torrents.systemHealth();
  }

  @Get('disk')
  @ApiOperation({
    summary: 'Disk statistics',
    description: 'Returns disk usage statistics for the system',
  })
  @ApiResponse({
    status: 200,
    description: 'Disk usage statistics',
    schema: {
      type: 'object',
      properties: {
        stdout: { type: 'string', description: 'Command output' },
        stderr: { type: 'string', description: 'Command errors' },
      },
    },
  })
  async disk() {
    const { stdout, stderr } = await this.torrents.diskStats();
    return { stdout, stderr };
  }
}
