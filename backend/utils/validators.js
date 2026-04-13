/**
 * Simple validation helpers
 */

// Validate email
export const isValidEmail = (email) => {
  const regex = /^\S+@\S+\.\S+$/;
  return regex.test(email) && email.length <= 254;
};

// Validate password length
export const isValidPassword = (password) => {
  return password && password.length >= 6 && password.length <= 128;
};

// Validate rating
export const isValidRating = (rating) => {
  const numRating = Number(rating);
  return !isNaN(numRating) && numRating >= 1 && numRating <= 5;
};

// Get pagination values
export const getPagination = (page, limit, defaultLimit = 10) => {
  const p = Math.max(Number(page) || 1, 1);
  const l = Math.max(Number(limit) || defaultLimit, 1);
  return { page: p, limit: l, skip: (p - 1) * l };
};
