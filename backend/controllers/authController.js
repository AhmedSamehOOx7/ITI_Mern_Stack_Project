import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken } from '../utils/generateToken.js';
import { isValidEmail, isValidPassword } from '../utils/validators.js';
import { MSG } from '../constants/messages.js';
import { ROLES } from '../constants/roles.js';
import { sendError } from '../utils/errorHandler.js';
import { formatUser } from '../utils/responseBuilder.js';

// Set refresh cookie
const setCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000
  });
};

// Register user
export const register = async (req, res) => {
  try {
    const { name, email, password, role = ROLES.USER, adminCode } = req.body;

    if (![ROLES.USER, ROLES.ADMIN].includes(role)) {
      return sendError(res, 400, MSG.INVALID_ROLE);
    }

    if (role === ROLES.ADMIN) {
      if (await User.countDocuments({ role: ROLES.ADMIN }) > 0) {
        return sendError(res, 403, MSG.ONLY_ONE_ADMIN);
      }
      if (adminCode !== (process.env.ADMIN_INVITE_CODE || 'ADMIN123')) {
        return sendError(res, 403, MSG.INVALID_ADMIN_CODE);
      }
    }

    if (await User.findOne({ email: email.toLowerCase() })) {
      return sendError(res, 409, MSG.EMAIL_EXISTS);
    }

    const user = await User.create({ name, email, password, role });
    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    user.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await user.save();

    setCookie(res, refreshToken);
    res.status(201).json({
      message: MSG.REGISTER_OK,
      token: accessToken,
      user: formatUser(user)
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalEmail = (email || '').toString().trim().toLowerCase();
    const normalPass = (password || '').toString();

    if (!isValidEmail(normalEmail) || !isValidPassword(normalPass)) {
      return sendError(res, 401, MSG.AUTH_ERROR);
    }

    const user = await User.findOne({ email: normalEmail }).select('+password +refreshTokenHash');
    if (!user || !user.isActive || !(await user.matchPassword(normalPass))) {
      return sendError(res, 401, MSG.AUTH_ERROR);
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    user.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await user.save();

    setCookie(res, refreshToken);
    res.json({
      message: MSG.LOGIN_OK,
      token: accessToken,
      user: formatUser(user)
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Get current user
export const getMe = async (req, res) => {
  res.json({ user: formatUser(req.user) });
};

// Logout user
export const logout = async (req, res) => {
  try {
    if (req.user?._id) {
      await User.findByIdAndUpdate(req.user._id, { $unset: { refreshTokenHash: 1 } });
    }
    res.clearCookie('refreshToken');
    res.json({ message: MSG.LOGOUT_OK });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Refresh token
export const refreshAccessToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return sendError(res, 401, MSG.LOGIN_FIRST);
    }

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('+refreshTokenHash');

    if (!user?.refreshTokenHash || !(await bcrypt.compare(token, user.refreshTokenHash))) {
      return sendError(res, 401, MSG.LOGIN_FIRST);
    }

    const newAccessToken = generateAccessToken(user._id.toString());
    const newRefreshToken = generateRefreshToken(user._id.toString());

    user.refreshTokenHash = await bcrypt.hash(newRefreshToken, 10);
    await user.save();

    setCookie(res, newRefreshToken);
    res.json({ token: newAccessToken });
  } catch (error) {
    sendError(res, 401, MSG.LOGIN_FIRST);
  }
};
