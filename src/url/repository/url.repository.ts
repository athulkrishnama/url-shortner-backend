import { UrlDocument } from '../schema/url.schema';
import { BaseRepository } from '../../common/repository/base.repository';

export abstract class UrlRepository extends BaseRepository<UrlDocument> {
  abstract findByShortCode(shortCode: string): Promise<UrlDocument | null>;
  abstract findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<UrlDocument[]>;
  abstract countByUser(userId: string): Promise<number>;
  abstract existsByShortCode(shortCode: string): Promise<boolean>;
}
