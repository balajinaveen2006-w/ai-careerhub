export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'careerhub_jwt_fallback_secret_key_2026',
  expiresIn: process.env.JWT_EXPIRE || '7d',
};
