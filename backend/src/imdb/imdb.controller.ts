import {
  Controller,
  Get,
  Post,
  Query,
  Param,
  Body,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ImdbService } from './imdb.service';

@ApiTags('IMDB/TMDB')
@Controller('api/imdb')
export class ImdbController {
  constructor(private readonly imdb: ImdbService) {}

  /**
   * Search IMDb for movies and TV shows
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('search')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Search movies and TV shows',
    description:
      'Search TMDB database for movies, TV shows, or both using a query string',
  })
  @ApiQuery({
    name: 'query',
    required: true,
    description: 'Search query string',
    example: 'Inception',
  })
  @ApiQuery({
    name: 'type',
    required: false,
    enum: ['movie', 'tv', 'multi'],
    description: 'Content type to search',
    example: 'movie',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number for pagination',
    example: '1',
  })
  @ApiQuery({
    name: 'include_adult',
    required: false,
    description: 'Include adult content',
    example: 'false',
  })
  @ApiQuery({
    name: 'language',
    required: false,
    description: 'Language code for localized results',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'Search completed successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            page: { type: 'number', example: 1 },
            results: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 27205 },
                  title: { type: 'string', example: 'Inception' },
                  overview: {
                    type: 'string',
                    example: 'A thief who steals corporate secrets...',
                  },
                  poster_path: {
                    type: 'string',
                    example: '/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
                  },
                  release_date: { type: 'string', example: '2010-07-15' },
                  vote_average: { type: 'number', example: 8.4 },
                  media_type: { type: 'string', example: 'movie' },
                },
              },
            },
            total_pages: { type: 'number', example: 1 },
            total_results: { type: 'number', example: 1 },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Missing query or invalid parameters',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  async searchInImdb(
    @Query('query') query: string,
    @Query('type') type: 'movie' | 'tv' | 'multi',
    @Query('page') page: string,
    @Query('include_adult') includeAdult: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    if (!query)
      return res
        .status(400)
        .json({ success: false, error: 'Search query is required' });

    try {
      const pageNum = page ? parseInt(page, 10) : 1;
      if (isNaN(pageNum) || pageNum < 1) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid page number' });
      }

      const includeAdultBool = includeAdult === 'true';
      const languageCode = language || 'en-US';

      const searchResults = await this.imdb.searchMoviesAndTV(
        query,
        type,
        pageNum,
        includeAdultBool,
        languageCode,
      );
      return res.json({ success: true, data: searchResults });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Find TMDB content by IMDb ID
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('find/:imdbId')
  async findByImdbId(
    @Param('imdbId') imdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    if (!imdbId)
      return res
        .status(400)
        .json({ success: false, error: 'IMDb ID is required' });

    try {
      const languageCode = language || 'en-US';
      const result = await this.imdb.findByImdbId(imdbId, languageCode);
      return res.json({ success: true, data: result });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Get movie details by TMDB ID
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('movie/:tmdbId')
  async getMovieDetails(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const details = await this.imdb.getMovieDetails(tmdbIdNum, languageCode);
      return res.json({ success: true, data: details });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Get movie credits by TMDB ID
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('movie/:tmdbId/credits')
  async getMovieCredits(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const credits = await this.imdb.getMovieCredits(tmdbIdNum, languageCode);
      return res.json({ success: true, data: credits });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Get TV show details by TMDB ID
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('tv/:tmdbId')
  async getTVDetails(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const details = await this.imdb.getTVDetails(tmdbIdNum, languageCode);
      return res.json({ success: true, data: details });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Get TV show credits by TMDB ID
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('tv/:tmdbId/credits')
  async getTVCredits(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const credits = await this.imdb.getTVCredits(tmdbIdNum, languageCode);
      return res.json({ success: true, data: credits });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Fetch IMDb data for torrent (moved from torrents controller)
   */
  @Get('torrent/:identifier')
  async getTorrentImdbData(
    @Param('identifier') identifier: string,
    @Res() res: any,
  ) {
    try {
      const imdb = await this.imdb.fetchIMDBData(identifier);
      return res.json({ success: true, imdb });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Get IMDb service cache statistics
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('cache/stats')
  async getCacheStats(@Req() req: any, @Res() res: any) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      const stats = this.imdb.getCacheStats();
      return res.json({ success: true, data: stats });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Clear IMDb service cache
   */
  @UseGuards(AuthGuard('jwt'))
  @Post('cache/clear')
  async clearCache(@Req() req: any, @Res() res: any) {
    const userId = Number(req?.user?.userId || 0);
    if (!userId)
      return res.status(401).json({ success: false, error: 'Unauthorized' });

    try {
      this.imdb.clearCache();
      return res.json({
        success: true,
        message: 'IMDb cache cleared successfully',
      });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public search IMDb for movies and TV shows (no auth required)
   */
  @Get('public/search')
  async publicSearchInImdb(
    @Query('query') query: string,
    @Query('type') type: 'movie' | 'tv' | 'multi',
    @Query('page') page: string,
    @Query('include_adult') includeAdult: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    if (!query)
      return res
        .status(400)
        .json({ success: false, error: 'Search query is required' });

    try {
      const pageNum = page ? parseInt(page, 10) : 1;
      if (isNaN(pageNum) || pageNum < 1) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid page number' });
      }

      const includeAdultBool = includeAdult === 'true';
      const languageCode = language || 'en-US';

      const searchResults = await this.imdb.searchMoviesAndTV(
        query,
        type,
        pageNum,
        includeAdultBool,
        languageCode,
      );
      return res.json({ success: true, data: searchResults });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public get movie details by TMDB ID (no auth required)
   */
  @Get('public/movie/:tmdbId')
  async publicGetMovieDetails(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const details = await this.imdb.getMovieDetails(tmdbIdNum, languageCode);
      return res.json({ success: true, data: details });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public get movie credits by TMDB ID (no auth required)
   */
  @Get('public/movie/:tmdbId/credits')
  async publicGetMovieCredits(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const credits = await this.imdb.getMovieCredits(tmdbIdNum, languageCode);
      return res.json({ success: true, data: credits });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public get TV show details by TMDB ID (no auth required)
   */
  @Get('public/tv/:tmdbId')
  async publicGetTVDetails(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const details = await this.imdb.getTVDetails(tmdbIdNum, languageCode);
      return res.json({ success: true, data: details });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public get TV show credits by TMDB ID (no auth required)
   */
  @Get('public/tv/:tmdbId/credits')
  async publicGetTVCredits(
    @Param('tmdbId') tmdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    try {
      const tmdbIdNum = parseInt(tmdbId, 10);
      if (isNaN(tmdbIdNum)) {
        return res
          .status(400)
          .json({ success: false, error: 'Invalid TMDB ID' });
      }

      const languageCode = language || 'en-US';
      const credits = await this.imdb.getTVCredits(tmdbIdNum, languageCode);
      return res.json({ success: true, data: credits });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  /**
   * Public find TMDB content by IMDb ID (no auth required)
   */
  @Get('public/find/:imdbId')
  async publicFindByImdbId(
    @Param('imdbId') imdbId: string,
    @Query('language') language: string,
    @Req() req: any,
    @Res() res: any,
  ) {
    if (!imdbId)
      return res
        .status(400)
        .json({ success: false, error: 'IMDb ID is required' });

    try {
      const languageCode = language || 'en-US';
      const result = await this.imdb.findByImdbId(imdbId, languageCode);
      return res.json({ success: true, data: result });
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }
}
