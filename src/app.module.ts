import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { registerENV } from './config/envConfig';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { HashServiceService } from './hash-service/hash-service.service';
import { HashServiceModule } from './hash-service/hash-service.module';
import { JwtModule } from './jwt/jwt.module';
import { UrlModule } from './url/url.module';
import { RedirectModule } from './redirect/redirect.module';

import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:
        process.env.NODE_ENV === 'production'
          ? '.env.production'
          : '.env.development',
      load: [registerENV],
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        transport:
          process.env.NODE_ENV !== 'production'
            ? {
                target: 'pino-pretty',
                options: {
                  singleLine: true,
                },
              }
            : {
                target: 'pino/file',
                options: { destination: './app.log' },
              },
      },
    }),
    UserModule,
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    HashServiceModule,
    JwtModule,
    UrlModule,
    RedirectModule,
  ],
  controllers: [AppController],
  providers: [AppService, HashServiceService],
})
export class AppModule {}
