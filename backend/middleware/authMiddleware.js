import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendError } from '../utils/errorHandler.js';
import { MSG } from '../constants/messages.js';

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return sendError(res, 401, MSG.TOKEN_MISSING);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password -refreshTokenHash');

    if (!user?.isActive) {
      return sendError(res, 401, MSG.TOKEN_INVALID);
    }

    req.user = user;
    next();
  } catch (error) {
    sendError(res, 401, MSG.TOKEN_INVALID);
  }
};

export default protect;
