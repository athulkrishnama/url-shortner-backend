import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Url, urlSchema } from './schema/url.schema';
import { UrlRepository } from './repository/url.repository';
import { MongooseUrlRepository } from './repository/mongoose/mongoose-url.repository';
import { UrlService } from './url.service';
import { UrlController } from './url.controller';
import { JwtModule } from '../jwt/jwt.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Url.name, schema: urlSchema }]),
    JwtModule,
  ],
  controllers: [UrlController],
  providers: [
    UrlService,
    { provide: UrlRepository, useClass: MongooseUrlRepository },
  ],
  exports: [UrlService],
})
export class UrlModule {}
