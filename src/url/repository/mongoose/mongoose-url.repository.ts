import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Url, UrlDocument } from '../../schema/url.schema';
import { UrlRepository } from '../url.repository';
import { MongooseBaseRepository } from '../../../common/repository/mongoose-base.repository';

@Injectable()
export class MongooseUrlRepository
  extends MongooseBaseRepository<UrlDocument>
  implements UrlRepository
{
  constructor(
    @InjectModel(Url.name)
    private readonly _urlModel: Model<UrlDocument>,
  ) {
    super(_urlModel);
  }

  async findByShortCode(shortCode: string): Promise<UrlDocument | null> {
    return this.findOne({ shortCode });
  }

  async findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<UrlDocument[]> {
    const skip = (page - 1) * limit;
    return this.findAll({ userId }, { sort: { createdAt: -1 }, skip, limit });
  }

  async countByUser(userId: string): Promise<number> {
    return this.count({ userId });
  }

  async existsByShortCode(shortCode: string): Promise<boolean> {
    return this.exists({ shortCode });
  }
}
