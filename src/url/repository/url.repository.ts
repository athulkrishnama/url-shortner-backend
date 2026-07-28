import { Url, UrlDocument } from '../schema/url.schema';

export abstract class UrlRepository {
  abstract create(url: Partial<Url>): Promise<UrlDocument>;
  abstract findByShortCode(shortCode: string): Promise<UrlDocument | null>;
  abstract findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<UrlDocument[]>;
  abstract countByUser(userId: string): Promise<number>;
  abstract existsByShortCode(shortCode: string): Promise<boolean>;
}
