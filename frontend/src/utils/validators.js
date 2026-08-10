/**
 * Validates a name string.
 * Must be between 20 and 60 characters long.
 * @param {string} name
 * @returns {string|null} Error message if invalid, null if valid.
 */
export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return "Name is required.";
  }
  const trimmedLength = name.trim().length;
  if (trimmedLength < 20 || trimmedLength > 60) {
    return "Name must be between 20 and 60 characters.";
  }
  return null;
};

/**
 * Validates an email address.
 * Uses a standard regex pattern for email validation.
 * @param {string} email
 * @returns {string|null} Error message if invalid, null if valid.
 */
export const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return "Email is required.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }
  return null;
};

/**
 * Validates a password.
 * Must be 8-16 characters, contain at least one uppercase letter, and one special character.
 * @param {string} password
 * @returns {string|null} Error message if invalid, null if valid.
 */
export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }
  if (password.length < 8 || password.length > 16) {
    return "Password must be between 8 and 16 characters.";
  }
  const hasUppercase = /[A-Z]/.test(password);
  if (!hasUppercase) {
    return "Password must contain at least one uppercase letter.";
  }
  // Standard special characters check
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>\-_+=/\\[\]~]/.test(password);
  if (!hasSpecialChar) {
    return "Password must contain at least one special character.";
  }
  return null;
};

/**
 * Validates an address.
 * Must not exceed 400 characters.
 * @param {string} address
 * @returns {string|null} Error message if invalid, null if valid.
 */
export const validateAddress = (address) => {
  if (!address || address.trim().length === 0) {
    return "Address is required.";
  }
  if (address.trim().length > 400) {
    return "Address cannot exceed 400 characters.";
  }
  return null;
};
