import { ConfigService, ConfigType, registerAs } from '@nestjs/config';
import { z } from 'zod';

export const envSchema = z.object({
  MONGODB_URI: z.url(),
  PORT: z.coerce.number().min(1).max(65535),
});

export const registerENV = registerAs('ENV', () =>
  envSchema.parse(process.env),
);

export function getEnvConfig(configService: ConfigService) {
  return configService.get('ENV') as z.infer<typeof envSchema>;
}

export type ENVConfig = ConfigType<typeof registerENV>;
