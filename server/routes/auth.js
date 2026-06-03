import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { findUserByUsername, getUserById } from '../data/users.js';
import { RefreshTokenStore } from '../data/refreshTokens.js';
import { logActivity } from '../data/activityLog.js';

const router = express.Router();
const ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_SECRET || 'replace-with-a-strong-access-secret';
const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET || 'replace-with-a-strong-refresh-secret';
const ACCESS_TOKEN_EXPIRES_IN = '15m';
const REFRESH_TOKEN_EXPIRES_IN = '90d';

if (process.env.NODE_ENV === 'production') {
  if (
    !process.env.JWT_ACCESS_SECRET ||
    !process.env.JWT_REFRESH_SECRET ||
    !process.env.ADMIN_USERNAME ||
    !process.env.ADMIN_PASSWORD
  ) {
    throw new Error(
      'Production requires JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, ADMIN_USERNAME, and ADMIN_PASSWORD environment variables.',
    );
  }
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'Too many refresh attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

function createAccessToken(user) {
  return jwt.sign({ id: user.id, username: user.username, role: user.role }, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
  });
}

function createRefreshToken(user) {
  return jwt.sign({ id: user.id, username: user.username, role: user.role }, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
  });
}

function authenticateAccessToken(req, res, next) {
  const token = req.cookies.accessToken;
  if (!token) {
    return res.status(401).json({ message: 'Access token missing' });
  }

  let payload;
  try {
    payload = jwt.verify(token, ACCESS_TOKEN_SECRET);
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired access token' });
  }

  req.user = {
    id: payload.id,
    username: payload.username,
    role: payload.role,
  };
  next();
}

function cookieOptions(path = '/') {
  return {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: path === '/api/auth' ? 90 * 24 * 60 * 60 * 1000 : 15 * 60 * 1000,
    path,
  };
}

router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  const user = findUserByUsername(username);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);
  // store hashed refresh token persistently
  await RefreshTokenStore.addToken(user.id, refreshToken);
  await logActivity(user.id, user.username, user.role, 'login', 'Admin signed in successfully');

  res.cookie('accessToken', accessToken, cookieOptions('/'));
  res.cookie('refreshToken', refreshToken, cookieOptions('/api/auth'));

  return res.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
});

router.post('/refresh', refreshLimiter, async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token missing.' });
  }

  let payload;
  try {
    payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
  } catch (err) {
    return res.status(401).json({ message: 'Invalid refresh token.' });
  }

  if (!(await RefreshTokenStore.hasToken(payload.id, refreshToken))) {
    // Possible refresh token reuse or theft. Invalidate all sessions for this user.
    await logActivity(payload.id, payload.username, payload.role, 'token_reuse_detected', 'Unrecognized refresh token used');
    await RefreshTokenStore.removeAllForUser(payload.id);
    return res.status(401).json({ message: 'Refresh token not recognized. Please log in again.' });
  }

  const user = getUserById(payload.id);
  if (!user) {
    return res.status(401).json({ message: 'User not found.' });
  }

  const newRefreshToken = createRefreshToken(user);
  const rotated = await RefreshTokenStore.rotateToken(user.id, refreshToken, newRefreshToken);
  if (!rotated) {
    await RefreshTokenStore.removeTokenByToken(refreshToken);
    await RefreshTokenStore.addToken(user.id, newRefreshToken);
  }

  const accessToken = createAccessToken(user);
  await logActivity(user.id, user.username, user.role, 'refresh', 'Refresh token rotated');
  res.cookie('accessToken', accessToken, cookieOptions('/'));
  res.cookie('refreshToken', newRefreshToken, cookieOptions('/api/auth'));

  return res.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
});

router.post('/logout', async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (refreshToken) {
    await RefreshTokenStore.removeTokenByToken(refreshToken);
    try {
      const payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
      await logActivity(payload.id, payload.username, payload.role, 'logout', 'Admin signed out');
    } catch (err) {
      // ignore invalid or expired refresh token payload
    }
  }

  res.clearCookie('accessToken', { path: '/' });
  res.clearCookie('refreshToken', { path: '/api/auth' });
  return res.json({ success: true });
});

router.get('/me', authenticateAccessToken, (req, res) => {
  return res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role,
    },
  });
});

export { authenticateAccessToken };
export default router;
