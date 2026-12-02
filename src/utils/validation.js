/** Validation rules for the contact form. Returns an object of field -> error message. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/;

const isValidDigitCount = (phone) => {
  const digits = phone.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15;
};

export function validateContactForm(values) {
  const errors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (!name) errors.fullName = 'Full name is required.';
  else if (name.length < 2) errors.fullName = 'Name must be at least 2 characters.';
  else if (!/^[a-zA-Z\s.'-]+$/.test(name)) errors.fullName = 'Name can only contain letters, spaces and . \' -';

  if (!email) errors.email = 'Email address is required.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  if (!phone) errors.phone = 'Phone number is required.';
  else if (!PHONE_PATTERN.test(phone) || !isValidDigitCount(phone))
    errors.phone = 'Please enter a valid phone number (7–15 digits).';

  if (!message) errors.message = 'Message is required.';
  else if (message.length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (message.length > 1000) errors.message = 'Message must be under 1000 characters.';

  return errors;
}
