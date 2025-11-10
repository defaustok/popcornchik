import { Controller, Get, Param, Query } from '@nestjs/common';
import { LocalTmdbAccountService } from '../services/local-tmdb-account.service';

@Controller()
export class LocalTmdbAccountController {
  constructor(private readonly accountService: LocalTmdbAccountService) {}

  @Get('account')
  async getAccountDetails(@Query('session_id') sessionId: string) {
    if (!sessionId) {
      return { status_code: 401, status_message: 'Session ID required' };
    }

    const accountDetails = await this.accountService.getAccountDetails(sessionId);
    return accountDetails;
  }

  @Get('account/:account_id/favorite/movies')
  async getFavoriteMovies(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const favorites = await this.accountService.getFavoriteMovies(accountIdNum, pageNum, language);
    return favorites;
  }

  @Get('account/:account_id/favorite/tv')
  async getFavoriteTvShows(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const favorites = await this.accountService.getFavoriteTvShows(accountIdNum, pageNum, language);
    return favorites;
  }

  @Get('account/:account_id/watchlist/movies')
  async getWatchlistMovies(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const watchlist = await this.accountService.getWatchlistMovies(accountIdNum, pageNum, language);
    return watchlist;
  }

  @Get('account/:account_id/watchlist/tv')
  async getWatchlistTvShows(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const watchlist = await this.accountService.getWatchlistTvShows(accountIdNum, pageNum, language);
    return watchlist;
  }

  @Get('account/:account_id/rated/movies')
  async getRatedMovies(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const rated = await this.accountService.getRatedMovies(accountIdNum, pageNum, language);
    return rated;
  }

  @Get('account/:account_id/rated/tv')
  async getRatedTvShows(
    @Param('account_id') accountId: string,
    @Query('session_id') sessionId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const accountIdNum = parseInt(accountId, 10);
    if (isNaN(accountIdNum)) {
      return { status_code: 404, status_message: 'Account not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const rated = await this.accountService.getRatedTvShows(accountIdNum, pageNum, language);
    return rated;
  }
}