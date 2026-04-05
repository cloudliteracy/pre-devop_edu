const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const getProfilePhotoUrl = (photoPath) => {
  if (!photoPath) return null;

  const cleanedPath = photoPath.replace(/\\/g, '/').trim();

  if (/^https?:\/\//i.test(cleanedPath)) {
    return cleanedPath;
  }

  return cleanedPath.startsWith('/')
    ? `${API_BASE_URL}${cleanedPath}`
    : `${API_BASE_URL}/${cleanedPath}`;
};
