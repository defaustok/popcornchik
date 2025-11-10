import { Controller, Get, Param, Query } from '@nestjs/common';
import { LocalTmdbAccountStatesService } from '../services/local-tmdb-account-states.service';

@Controller()
export class LocalTmdbAccountStatesController {
  constructor(private readonly accountStatesService: LocalTmdbAccountStatesService) {}

  @Get('movie/:movie_id/account_states')
  async getMovieAccountStates(
    @Param('movie_id') movieId: string,
    @Query('session_id') sessionId?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const accountStates = await this.accountStatesService.getMovieAccountStates(movieIdNum, sessionId);
    
    if (!accountStates) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return accountStates;
  }

  @Get('tv/:tv_id/account_states')
  async getTvAccountStates(
    @Param('tv_id') tvId: string,
    @Query('session_id') sessionId?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const accountStates = await this.accountStatesService.getTvAccountStates(tvIdNum, sessionId);
    
    if (!accountStates) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return accountStates;
  }
}