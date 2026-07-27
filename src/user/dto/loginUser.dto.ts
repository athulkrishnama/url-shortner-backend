import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { VALUES } from '../../constants/values';
import { ERROR_MESSAGES } from '../../constants/ErrorMessages';
import { Expose, Transform } from 'class-transformer';

export class LoginUserRequestDTO {
  @IsEmail({}, { message: ERROR_MESSAGES.INVALID_EMAIL })
  email!: string;

  @IsString()
  @MinLength(VALUES.MIN_PASSWAORD_LENGTH, {
    message: ERROR_MESSAGES.PASSWORD_MIN_LENGTH,
  })
  @MaxLength(VALUES.MAX_PASSWORD_LENGTH, {
    message: ERROR_MESSAGES.PASSWORD_MAX_LENGTH,
  })
  password!: string;
}

export class LoginUserResponseDTO {
  @Expose()
  @Transform(({ obj }) => {
    const target = obj as
      { _id?: { toString(): string }; id?: string } | undefined;
    return target?._id?.toString() || target?.id;
  })
  id!: string;

  @Expose()
  email!: string;

  @Expose()
  name!: string;
}
