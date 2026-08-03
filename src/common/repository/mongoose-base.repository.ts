import { Model } from 'mongoose';
import { BaseRepository } from './base.repository';

export abstract class MongooseBaseRepository<T> implements BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: any): Promise<T> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).exec();
  }

  async findOne(filter: Record<string, any>): Promise<T | null> {
    return this.model.findOne(filter).exec();
  }

  async findAll(
    filter: Record<string, any> = {},
    options: { skip?: number; limit?: number; sort?: any } = {},
  ): Promise<T[]> {
    const query = this.model.find(filter);
    if (options.sort) query.sort(options.sort);
    if (options.skip) query.skip(options.skip);
    if (options.limit) query.limit(options.limit);
    return query.exec();
  }

  async count(filter: Record<string, any> = {}): Promise<number> {
    return this.model.countDocuments(filter).exec();
  }

  async exists(filter: Record<string, any>): Promise<boolean> {
    const count = await this.model.countDocuments(filter).exec();
    return count > 0;
  }
}
