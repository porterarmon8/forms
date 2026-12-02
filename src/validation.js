
export function validate(fields) {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = 'Name required';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Invalid email. Enter a valid email address';
  }

  if (!/^\d{10}$/.test(fields.phone)) {
    errors.phone = '10-digit phone required';
  }

  if (!fields.category) {
    errors.category = 'Select a team';
  }

  return errors;
}
