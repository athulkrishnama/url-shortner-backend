import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UrlService } from './url.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../types/jwt.types';
import {
  CreateUrlRequestDTO,
  PaginationQueryDTO,
  UrlResponseDTO,
} from './dto/url.dto';
import { HTTPMessages } from '../constants/HTTPMessages';

@Controller('url')
@UseGuards(AuthGuard)
export class UrlController {
  constructor(private readonly _urlService: UrlService) {}

  @Post()
  async createUrl(
    @Body() dto: CreateUrlRequestDTO,
    @CurrentUser() user: JwtPayload,
  ) {
    const urlDoc = await this._urlService.createShortUrl(
      user.userId,
      dto.originalUrl,
    );
    const urlResponse = plainToInstance(UrlResponseDTO, urlDoc.toObject(), {
      excludeExtraneousValues: true,
    });
    return {
      message: HTTPMessages.URL_CREATED_SUCCESSFULLY,
      url: urlResponse,
    };
  }

  @Get()
  async getUserUrls(
    @Query() query: PaginationQueryDTO,
    @CurrentUser() user: JwtPayload,
  ) {
    const { urls, total, page, limit } = await this._urlService.getUserUrls(
      user.userId,
      query.page,
      query.limit,
    );
    const urlResponses = plainToInstance(
      UrlResponseDTO,
      urls.map((u) => u.toObject()),
      { excludeExtraneousValues: true },
    );
    return {
      message: HTTPMessages.URLS_FETCHED_SUCCESSFULLY,
      urls: urlResponses,
      total,
      page,
      limit,
    };
  }
}
