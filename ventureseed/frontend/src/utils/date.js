/**
 * Formats a date string into a user-friendly format (e.g., 24 Oct 2026)
 * @param {string|Date} dateString 
 * @returns {string}
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return 'N/A';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Calculates remaining days until deadline
 * @param {string|Date} deadlineDate 
 * @returns {{ daysLeft: number, isExpired: boolean, text: string }}
 */
export const getDaysRemaining = (deadlineDate) => {
  if (!deadlineDate) return { daysLeft: 0, isExpired: true, text: 'No deadline' };
  
  const end = new Date(deadlineDate);
  const now = new Date();
  
  const diffTime = end.getTime() - now.getTime();
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (days <= 0) {
    return { daysLeft: 0, isExpired: true, text: 'Ended' };
  } else if (days === 1) {
    return { daysLeft: 1, isExpired: false, text: '1 day left' };
  } else {
    return { daysLeft: days, isExpired: false, text: `${days} days left` };
  }
};
