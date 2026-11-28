/**
 * Form field validator helpers
 */
export const validateEmail = (email) => {
  if (!email || !email.trim()) return 'Email address is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) return 'Please enter a valid email address';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters long';
  return '';
};

export const validateUsername = (username) => {
  if (!username || !username.trim()) return 'Username is required';
  if (username.trim().length < 3) return 'Username must be at least 3 characters';
  if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
    return 'Username can only contain letters, numbers, and underscores';
  }
  return '';
};

export const validateCampaignForm = (data) => {
  const errors = {};
  if (!data.title || !data.title.trim()) {
    errors.title = 'Campaign title is required';
  } else if (data.title.trim().length < 5) {
    errors.title = 'Title must be at least 5 characters';
  }

  if (!data.description || !data.description.trim()) {
    errors.description = 'Campaign description is required';
  } else if (data.description.trim().length < 20) {
    errors.description = 'Description should be at least 20 characters';
  }

  if (!data.category) {
    errors.category = 'Please select a campaign category';
  }

  const goal = Number(data.fundingGoal);
  if (!data.fundingGoal || isNaN(goal) || goal <= 0) {
    errors.fundingGoal = 'Enter a valid funding goal greater than ₹0';
  } else if (goal < 1000) {
    errors.fundingGoal = 'Funding goal should be at least ₹1,000';
  }

  if (!data.startDate) {
    errors.startDate = 'Start date is required';
  }

  if (!data.endDate) {
    errors.endDate = 'End date is required';
  } else if (data.startDate && new Date(data.endDate) <= new Date(data.startDate)) {
    errors.endDate = 'End date must be after start date';
  }

  return errors;
};
