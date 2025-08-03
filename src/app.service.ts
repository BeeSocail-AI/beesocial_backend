import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): string {
    return 'Beesocial Event Management is running!';
  }

  getVersion() {
    return {
      name: 'Beesocial Event Management Application',
      version: '1.0.0',
      description: 'The backend application for Beesocial',
      timestamp: new Date().toISOString(),
    };
  }
}