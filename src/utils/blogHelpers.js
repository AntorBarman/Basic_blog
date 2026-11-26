const CATEGORIES = ['React & UI', 'JavaScript', 'Architecture', 'Productivity', 'Web Dev'];

export function getCategoryByPostId(id) {
  return CATEGORIES[(id - 1) % CATEGORIES.length];
}

export function getReadingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 45));
  return `${minutes} min read`;
}

export function getAllCategories() {
  return ['All', ...CATEGORIES];
}