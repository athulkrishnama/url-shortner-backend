import { Controller, Get, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { UrlService } from '../url/url.service';

@Controller()
export class RedirectController {
  constructor(private readonly _urlService: UrlService) {}

  @Get(':shortCode')
  async redirect(
    @Param('shortCode') shortCode: string,
    @Res() res: Response,
  ): Promise<void> {
    const originalUrl = await this._urlService.resolveShortCode(shortCode);
    res.redirect(302, originalUrl);
  }
}
