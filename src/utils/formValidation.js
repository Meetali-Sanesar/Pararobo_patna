const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,19}$/;

export const initialContactValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  projectDetails: '',
};

/**
 * Validate a single contact form field.
 * Returns an error message string or empty string when valid.
 */
export function validateContactField(name, value) {
  const trimmed = (value ?? '').trim();

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      return '';

    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
      return '';

    case 'phone':
      if (!trimmed) return 'Please enter your phone number.';
      if (!PHONE_REGEX.test(trimmed)) return 'Please enter a valid phone number.';
      return '';

    case 'company':
      if (!trimmed) return 'Please enter your company or organization name.';
      if (trimmed.length < 2) return 'Company name must be at least 2 characters.';
      return '';

    case 'service':
      if (!trimmed) return 'Please select a service.';
      return '';

    case 'projectDetails':
      if (!trimmed) return 'Please share a brief overview of your project.';
      if (trimmed.length < 15) return 'Please provide at least 15 characters about your requirements.';
      return '';

    default:
      return '';
  }
}

/**
 * Validate all fields in the contact form and return { isValid, errors }.
 */
export function validateContactForm(values) {
  const errors = {};
  Object.keys(initialContactValues).forEach((field) => {
    const error = validateContactField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
