import { validationResult } from 'express-validator';
import { MSG } from '../constants/messages.js';

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: MSG.VALIDATION_ERROR,
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

export default validateRequest;
