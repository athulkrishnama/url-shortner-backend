import { ConfigService, ConfigType, registerAs } from '@nestjs/config';
import { z } from 'zod';

export const envSchema = z.object({
  MONGODB_URI: z.string().url(),
  PORT: z.coerce.number().min(1).max(65535),
  ACCESS_TOKEN_SECRET: z.string(),
  ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
  REFRESH_TOKEN_SECRET: z.string(),
  REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
  FRONTEND_URL: z.string().url(),
});

export const registerENV = registerAs('ENV', () =>
  envSchema.parse(process.env),
);

export function getEnvConfig(configService: ConfigService) {
  return configService.get('ENV') as z.infer<typeof envSchema>;
}

export type ENVConfig = ConfigType<typeof registerENV>;
