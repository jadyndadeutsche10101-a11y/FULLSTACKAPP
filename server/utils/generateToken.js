import jwt from 'jsonwebtoken';

/**
 * Creates a signed JWT for an authenticated user.
 * @param {string} userId MongoDB user id.
 * @returns {string}
 */
export default function generateToken(userId) {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing. Add it to server/.env before using authentication.');
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}
