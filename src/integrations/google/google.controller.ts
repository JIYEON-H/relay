import { Controller, Get } from '@nestjs/common';

@Controller('integrations/google')
export class GoogleController {
  @Get('connect')
  connect() {
    return {
      message: 'Connect Google',
    };
  }
}
