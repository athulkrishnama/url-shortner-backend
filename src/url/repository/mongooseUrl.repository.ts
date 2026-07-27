import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Url, UrlDocument } from '../schema/url.schema';
import { UrlRepository } from './url.repository';

@Injectable()
export class MongooseUrlRepository implements UrlRepository {
  constructor(
    @InjectModel(Url.name)
    private readonly _urlModel: Model<UrlDocument>,
  ) {}

  async create(url: Partial<Url>): Promise<UrlDocument> {
    return this._urlModel.create(url);
  }

  async findByShortCode(shortCode: string): Promise<UrlDocument | null> {
    return this._urlModel.findOne({ shortCode }).exec();
  }

  async findAllByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<UrlDocument[]> {
    const skip = (page - 1) * limit;
    return this._urlModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async countByUser(userId: string): Promise<number> {
    return this._urlModel.countDocuments({ userId }).exec();
  }

  async existsByShortCode(shortCode: string): Promise<boolean> {
    const count = await this._urlModel.countDocuments({ shortCode }).exec();
    return count > 0;
  }
}
