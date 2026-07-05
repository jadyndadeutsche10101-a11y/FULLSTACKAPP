import { validationResult } from 'express-validator';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Converts express-validator results into a simple message list for API responses.
 */
function formatValidationErrors(req) {
  const result = validationResult(req);
  return result.isEmpty() ? null : result.array().map((error) => error.msg);
}

/**
 * Sends the normalized authentication payload used by register and login.
 */
function sendAuthResponse(res, user, statusCode = 200) {
  res.status(statusCode).json({
    success: true,
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

/**
 * Registers a new student account and returns a JWT.
 */
export const registerUser = asyncHandler(async (req, res) => {
  const errors = formatValidationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json({ success: false, message: 'Email is already registered' });
  }

  const user = await User.create({ name, email, password });
  sendAuthResponse(res, user, 201);
});

/**
 * Authenticates a user with email and password.
 */
export const loginUser = asyncHandler(async (req, res) => {
  const errors = formatValidationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  sendAuthResponse(res, user);
});

/**
 * Returns the authenticated user's profile.
 */
export const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});
