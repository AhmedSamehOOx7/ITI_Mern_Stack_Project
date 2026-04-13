import { sendError } from '../utils/errorHandler.js';
import { MSG } from '../constants/messages.js';
import { ROLES } from '../constants/roles.js';

const adminOnly = (req, res, next) => {
  if (req.user?.role !== ROLES.ADMIN) {
    return sendError(res, 403, MSG.FORBIDDEN);
  }
  next();
};

export default adminOnly;
