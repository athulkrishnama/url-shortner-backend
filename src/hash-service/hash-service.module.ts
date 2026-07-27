import { Module } from '@nestjs/common';
import { HashServiceService } from './hash-service.service';

@Module({
  providers: [HashServiceService],
  exports: [HashServiceService],
})
export class HashServiceModule {}
