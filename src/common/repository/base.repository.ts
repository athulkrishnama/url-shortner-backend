export abstract class BaseRepository<T> {
  abstract create(data: Partial<T> | Record<string, any>): Promise<T>;
  abstract findById(id: string): Promise<T | null>;
  abstract findOne(filter: Record<string, any>): Promise<T | null>;
  abstract findAll(
    filter?: Record<string, any>,
    options?: { skip?: number; limit?: number; sort?: any },
  ): Promise<T[]>;
  abstract count(filter?: Record<string, any>): Promise<number>;
  abstract exists(filter: Record<string, any>): Promise<boolean>;
}
