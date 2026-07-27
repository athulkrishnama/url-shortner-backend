import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { VALUES } from '../../constants/values';
import { ERROR_MESSAGES } from '../../constants/ErrorMessages';

export class createUserRequestDTO {
  @IsEmail({}, { message: ERROR_MESSAGES.INVALID_EMAIL })
  email!: string;

  @IsString()
  @MinLength(VALUES.MIN_NAME_LENGTH, {
    message: ERROR_MESSAGES.NAME_MIN_LENGTH,
  })
  @MaxLength(VALUES.MAX_NAME_LENGTH, {
    message: ERROR_MESSAGES.NAME_MAX_LENGTH,
  })
  name!: string;

  @IsString()
  @MinLength(VALUES.MIN_PASSWAORD_LENGTH, {
    message: ERROR_MESSAGES.PASSWORD_MIN_LENGTH,
  })
  @MaxLength(VALUES.MAX_PASSWORD_LENGTH, {
    message: ERROR_MESSAGES.PASSWORD_MAX_LENGTH,
  })
  password!: string;
}
