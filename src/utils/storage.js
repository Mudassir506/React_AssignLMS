// Local storage utility for instant saves
// This provides instant saving without waiting for Firebase

export const saveToStorage = (collectionName, data, id = null) => {
  try {
    const key = `lms_${collectionName}`;
    const existing = getFromStorage(collectionName);
    
    if (id) {
      // Update existing
      const index = existing.findIndex(item => item.id === id);
      if (index !== -1) {
        existing[index] = { ...existing[index], ...data, id };
      } else {
        existing.push({ ...data, id });
      }
    } else {
      // Add new
      const newId = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      existing.push({ ...data, id: newId });
    }
    
    localStorage.setItem(key, JSON.stringify(existing));
    return id || existing[existing.length - 1].id;
  } catch (error) {
    console.error('Error saving to storage:', error);
    throw error;
  }
};

export const getFromStorage = (collectionName) => {
  try {
    const key = `lms_${collectionName}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from storage:', error);
    return [];
  }
};

export const deleteFromStorage = (collectionName, id) => {
  try {
    const key = `lms_${collectionName}`;
    const existing = getFromStorage(collectionName);
    const filtered = existing.filter(item => item.id !== id);
    localStorage.setItem(key, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting from storage:', error);
    throw error;
  }
};

export const getByIdFromStorage = (collectionName, id) => {
  try {
    const existing = getFromStorage(collectionName);
    return existing.find(item => item.id === id) || null;
  } catch (error) {
    console.error('Error getting from storage:', error);
    return null;
  }
};

