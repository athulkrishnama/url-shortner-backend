import { VALUES } from './values';

export const ERROR_MESSAGES = {
  NAME_MIN_LENGTH: `name should be atleast ${VALUES.MIN_NAME_LENGTH} character long`,
  NAME_MAX_LENGTH: `name should be atmost ${VALUES.MAX_NAME_LENGTH} character long`,
  PASSWORD_MIN_LENGTH: `password should be atleast ${VALUES.MIN_PASSWAORD_LENGTH} character long`,
  PASSWORD_MAX_LENGTH: `password should be atmost ${VALUES.MAX_PASSWORD_LENGTH} character long`,
  INVALID_EMAIL: 'provide a valid email',
  EXISTING_EMAIL: 'provided email is already existing',
  INVALID_CREDENTIALS: 'Invalid email or password',
  INTERNAL_SERVER_ERROR: 'Internal server error',
  INVALID_OR_EXPIRED_REFRESH_TOKEN: 'Invalid or expired refresh token',
  MISSING_ACCESS_TOKEN: 'Access token is missing',
  INVALID_OR_EXPIRED_ACCESS_TOKEN: 'Invalid or expired access token',
  URL_NOT_FOUND: 'Short URL not found',
};
