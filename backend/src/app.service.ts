import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): string {
    return 'Event Management API is running!';
  }

  getVersion() {
    return {
      name: 'Event Management API',
      version: '1.0.0',
      description: 'A comprehensive event management system',
      timestamp: new Date().toISOString(),
    };
  }
}