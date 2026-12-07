import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { SESSION_COOKIE_NAME } from '../config/session.js';
import { startUserSession, endUserSession } from '../utils/session.js';

// Single shared message so wrong email and wrong password produce identical 401 responses
const INVALID_CREDENTIALS_MSG = 'Invalid email or password';

// Strips sensitive/internal fields and returns a safe user object
function serializeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
}

// POST /api/auth/register
export async function register(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase(); // Normalize email
    const name =
      typeof req.body.name === 'string' && req.body.name.trim()
        ? req.body.name.trim()
        : email.split('@')[0]; // Fallback name if omitted

    // Check if an account with this email already exists
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({
        error: {
          message: 'An account with that email already exists',
        },
      });
    }

    // Hash password with bcrypt (cost factor 12) before storing
    const passwordHash = await bcrypt.hash(req.body.password, 12);
    const user = await User.create({
      name,
      email,
      passwordHash,
    });

    // Regenerate and save session in MongoDB so user is signed in immediately
    await startUserSession(req, user);

    return res.status(201).json({
      user: serializeUser(user),
    });
  } catch (err) {
    // Handle race-condition duplicate key error from MongoDB unique index
    if (err?.code === 11000) {
      return res.status(409).json({
        error: {
          message: 'An account with that email already exists',
        },
      });
    }
    return next(err);
  }
}

// POST /api/auth/login
export async function login(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();

    // Explicitly include passwordHash because select: false is set on the schema
    const user = await User.findOne({ email }).select('+passwordHash');

    // Compare password only if user exists; otherwise stay false without leaking existence
    const matches = user
      ? await bcrypt.compare(req.body.password, user.passwordHash)
      : false;

    if (!matches) {
      return res.status(401).json({
        error: {
          message: INVALID_CREDENTIALS_MSG,
        },
      });
    }

    // Regenerate session ID on login to prevent session fixation
    await startUserSession(req, user);

    return res.status(200).json({
      user: serializeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

// POST /api/auth/logout
export async function logout(req, res, next) {
  try {
    // Destroy session record in MongoDB if present
    if (req.session) {
      await endUserSession(req);
    }

    // Clear the browser session cookie with matching cookie flags
    res.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    return res.status(200).json({
      message: 'Logged out',
    });
  } catch (err) {
    return next(err);
  }
}

// GET /api/auth/me
export async function me(req, res, next) {
  try {
    const userId = req.session?.userId;
    if (!userId) {
      return res.status(401).json({
        error: {
          message: 'Not authenticated',
        },
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({
        error: {
          message: 'Not authenticated',
        },
      });
    }

    return res.status(200).json({
      user: serializeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}