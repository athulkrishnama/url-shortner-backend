export interface JwtPayload {
  userId: string;
}

export interface TokenResult {
  token: string;
  expiresIn: string | number;
}
