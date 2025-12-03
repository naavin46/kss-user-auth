export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 6;

export const validateEmail = email => {
  if (!email.trim()) {
    return 'Email is required';
  }
  if (!EMAIL_REGEX.test(email)) {
    return 'Invalid email format';
  }
  return null;
};

export const validatePassword = password => {
  if (!password.trim()) {
    return 'Password is required';
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  return null;
};

export const validateName = name => {
  if (!name.trim()) {
    return 'Name is required';
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters';
  }
  return null;
};

export const validateLoginForm = (email, password) => {
  const emailError = validateEmail(email);
  if (emailError) {
    return emailError;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return passwordError;
  }

  return null;
};

export const validateSignupForm = (name, email, password) => {
  const nameError = validateName(name);
  if (nameError) {
    return nameError;
  }

  const emailError = validateEmail(email);
  if (emailError) {
    return emailError;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return passwordError;
  }

  return null;
};
