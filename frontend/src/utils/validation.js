export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateCustomer = (customer) => {
  const errors = {};

  if (!validateRequired(customer.name)) {
    errors.name = 'Name is required';
  }

  if (!validateRequired(customer.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(customer.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!validateRequired(customer.phone)) {
    errors.phone = 'Phone is required';
  }

  if (!validateRequired(customer.address)) {
    errors.address = 'Address is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
