export function getUser() {
  if (typeof window === 'undefined') return null;
  
  try {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  } catch (e) {
    return null;
  }
}