import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, userSchema } from './schema/user.schema';
import { UserRepository } from './repository/user.repository';
import { MongooseUserRepository } from './repository/mongoose/mongoose-user.repository';
import { HashServiceService } from '../hash-service/hash-service.service';
import { JwtModule } from '../jwt/jwt.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: userSchema }]),
    JwtModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    { provide: UserRepository, useClass: MongooseUserRepository },
    HashServiceService,
  ],
})
export class UserModule {}
