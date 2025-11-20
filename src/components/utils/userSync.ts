/**
 * User Data Synchronization Utilities
 * 
 * Ensures user profile updates are synchronized across:
 * - Individual localStorage keys (userName, userEmail, etc.)
 * - Users array in localStorage
 * - All components displaying user information
 */

import type { User } from '../types';

/**
 * Get the current logged-in user's ID
 */
export function getCurrentUserId(): string | null {
  return localStorage.getItem('currentUserId') || localStorage.getItem('userId');
}

/**
 * Get the current user's complete data from users array
 */
export function getCurrentUser(): User | null {
  const userId = getCurrentUserId();
  if (!userId) return null;

  const usersJson = localStorage.getItem('users');
  if (!usersJson) return null;

  const users: User[] = JSON.parse(usersJson);
  return users.find(u => u.id === userId) || null;
}

/**
 * Get all users from localStorage
 */
export function getAllUsers(): User[] {
  const usersJson = localStorage.getItem('users');
  return usersJson ? JSON.parse(usersJson) : [];
}

/**
 * Update user data in both the users array and individual localStorage keys
 * This ensures consistency across the entire application
 */
export function updateUserData(userId: string, updates: Partial<User>): boolean {
  try {
    // Get current users array
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      console.error('User not found:', userId);
      return false;
    }

    // Update user in array
    users[userIndex] = { ...users[userIndex], ...updates };
    
    // Save back to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    // If updating current user, also update individual keys for backward compatibility
    const currentUserId = getCurrentUserId();
    if (currentUserId === userId) {
      if (updates.name !== undefined) {
        localStorage.setItem('userName', updates.name);
      }
      if (updates.email !== undefined) {
        localStorage.setItem('userEmail', updates.email);
      }
      if (updates.role !== undefined) {
        localStorage.setItem('userRole', updates.role);
      }
      if (updates.avatar !== undefined) {
        if (updates.avatar) {
          localStorage.setItem('profilePicture', updates.avatar);
        } else {
          localStorage.removeItem('profilePicture');
        }
      }
    }

    return true;
  } catch (error) {
    console.error('Error updating user data:', error);
    return false;
  }
}

/**
 * Sync current user data from users array to individual localStorage keys
 * Call this on app initialization and after updates
 */
export function syncCurrentUserData(): void {
  const user = getCurrentUser();
  if (!user) return;

  localStorage.setItem('userName', user.name);
  localStorage.setItem('userEmail', user.email);
  localStorage.setItem('userRole', user.role);
  
  if (user.avatar) {
    localStorage.setItem('profilePicture', user.avatar);
  } else {
    localStorage.removeItem('profilePicture');
  }
}

/**
 * Create or update a user
 */
export function saveUser(user: User): boolean {
  try {
    const users = getAllUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);

    if (existingIndex >= 0) {
      // Update existing user
      users[existingIndex] = user;
    } else {
      // Add new user
      users.push(user);
    }

    localStorage.setItem('users', JSON.stringify(users));

    // If this is the current user, sync individual keys
    const currentUserId = getCurrentUserId();
    if (currentUserId === user.id) {
      syncCurrentUserData();
    }

    return true;
  } catch (error) {
    console.error('Error saving user:', error);
    return false;
  }
}

/**
 * Delete a user
 */
export function deleteUser(userId: string): boolean {
  try {
    const users = getAllUsers();
    const filteredUsers = users.filter(u => u.id !== userId);
    localStorage.setItem('users', JSON.stringify(filteredUsers));
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    return false;
  }
}

/**
 * Get user by ID
 */
export function getUserById(userId: string): User | null {
  const users = getAllUsers();
  return users.find(u => u.id === userId) || null;
}

/**
 * Update profile picture for a user
 */
export function updateUserAvatar(userId: string, avatar: string | undefined): boolean {
  return updateUserData(userId, { avatar });
}
