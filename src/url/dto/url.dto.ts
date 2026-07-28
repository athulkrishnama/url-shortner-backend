import { IsUrl } from 'class-validator';
import { Expose, Transform } from 'class-transformer';
import { IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUrlRequestDTO {
  @IsUrl({}, { message: 'Please provide a valid URL' })
  originalUrl!: string;
}

export class PaginationQueryDTO {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;
}

export class UrlResponseDTO {
  @Expose()
  @Transform(({ obj }) => {
    const target = obj as
      { _id?: { toString(): string }; id?: string } | undefined;
    return target?._id?.toString() || target?.id;
  })
  id!: string;

  @Expose()
  originalUrl!: string;

  @Expose()
  shortCode!: string;

  @Expose()
  createdAt!: Date;
}
