import { Controller, Get, Query, Res } from '@nestjs/common';
import { GoogleService } from './google.service';
import type { Response } from 'express';

@Controller('integrations/google')
export class GoogleController {
  constructor(private readonly googleService: GoogleService) {}

  @Get('connect')
  connect(@Res() res: Response) {
    return res.redirect(this.googleService.getAuthorizationUrl());
  }

  @Get('callback')
  callback(@Query('code') code: string) {
    return this.googleService.exchangeCodeForTokens(code);
  }
}
