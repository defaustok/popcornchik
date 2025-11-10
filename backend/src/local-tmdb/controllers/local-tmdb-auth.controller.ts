import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { LocalTmdbAuthService } from '../services/local-tmdb-auth.service';

@Controller()
export class LocalTmdbAuthController {
  constructor(private readonly authService: LocalTmdbAuthService) {}

  @Get('authentication/token/new')
  async createRequestToken() {
    return this.authService.createRequestToken();
  }

  @Post('authentication/session/new')
  async createSession(@Body('request_token') requestToken: string) {
    if (!requestToken) {
      return { status_code: 400, status_message: 'Request token is required' };
    }

    return this.authService.createSession(requestToken);
  }

  @Post('authentication/session')
  async deleteSession(@Body('session_id') sessionId: string) {
    if (!sessionId) {
      return { status_code: 400, status_message: 'Session ID is required' };
    }

    return this.authService.deleteSession(sessionId);
  }

  @Get('authentication')
  async validateKey(@Query('api_key') apiKey: string) {
    if (!apiKey) {
      return { status_code: 400, status_message: 'API key is required' };
    }

    return this.authService.validateKey(apiKey);
  }
}