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
  async callback(@Query('code') code: string) {
    const tokens = await this.googleService.exchangeCodeForTokens(code);
    return {
      connected: true,
      expiresIn: tokens.expires_in,
      scope: tokens.scope,
    };
  }

  @Get('refresh')
  async refresh() {
    const tokens = await this.googleService.refreshAccessToken();

    return {
      refreshed: true,
      expiresIn: tokens.expires_in,
      scope: tokens.scope,
    };
  }
}
