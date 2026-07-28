import { Injectable, NotFoundException } from '@nestjs/common';
import { UrlRepository } from './repository/url.repository';
import { UrlDocument } from './schema/url.schema';
import { ERROR_MESSAGES } from '../constants/ErrorMessages';

@Injectable()
export class UrlService {
  constructor(private readonly _urlRepository: UrlRepository) {}

  async createShortUrl(
    userId: string,
    originalUrl: string,
  ): Promise<UrlDocument> {
    const shortCode = await this._generateUniqueCode();
    return this._urlRepository.create({ userId, originalUrl, shortCode });
  }

  async getUserUrls(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{
    urls: UrlDocument[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [urls, total] = await Promise.all([
      this._urlRepository.findAllByUser(userId, page, limit),
      this._urlRepository.countByUser(userId),
    ]);
    return { urls, total, page, limit };
  }

  async resolveShortCode(shortCode: string): Promise<string> {
    const urlDoc = await this._urlRepository.findByShortCode(shortCode);
    if (!urlDoc) {
      throw new NotFoundException(ERROR_MESSAGES.URL_NOT_FOUND);
    }
    return urlDoc.originalUrl;
  }

  private async _generateUniqueCode(): Promise<string> {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code: string;
    let exists: boolean;

    do {
      code = Array.from({ length: 6 }, () =>
        chars.charAt(Math.floor(Math.random() * chars.length)),
      ).join('');
      exists = await this._urlRepository.existsByShortCode(code);
    } while (exists);

    return code;
  }
}
