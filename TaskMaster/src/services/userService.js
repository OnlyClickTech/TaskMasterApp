import apiService from './apiService';
import { DEV_CONFIG, isDevelopment, simulateDelay } from '../config/development';

class UserService {
  // Get user profile
  async getProfile() {
    try {
      if (isDevelopment()) {
        await simulateDelay(800);
        return {
          success: true,
          data: {
            user: DEV_CONFIG.MOCK_USER
          }
        };
      }

      const response = await apiService.get('/users/profile');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get profile');
    }
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await apiService.put('/users/profile', profileData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update profile');
    }
  }

  // Upload profile image
  async uploadProfileImage(imageUri) {
    try {
      const formData = new FormData();
      formData.append('profileImage', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'profile.jpg',
      });

      const response = await apiService.upload('/users/profile/image', formData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to upload image');
    }
  }

  // Get user bookings
  async getUserBookings(params = {}) {
    try {
      if (isDevelopment()) {
        await simulateDelay(600);
        return {
          success: true,
          data: {
            bookings: DEV_CONFIG.MOCK_BOOKINGS,
            totalCount: DEV_CONFIG.MOCK_BOOKINGS.length,
            currentPage: 1,
            totalPages: 1
          }
        };
      }

      const response = await apiService.get('/users/bookings', params);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get bookings');
    }
  }

  // Get user statistics
  async getUserStats() {
    try {
      if (isDevelopment()) {
        await simulateDelay(500);
        return {
          success: true,
          data: DEV_CONFIG.MOCK_STATS
        };
      }

      const response = await apiService.get('/users/stats');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get statistics');
    }
  }

  // Add device token for push notifications
  async addDeviceToken(deviceToken) {
    try {
      const response = await apiService.post('/users/device-token', {
        deviceToken,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to add device token');
    }
  }

  // Remove device token
  async removeDeviceToken(deviceToken) {
    try {
      const response = await apiService.delete('/users/device-token', {
        deviceToken,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to remove device token');
    }
  }

  // Deactivate account
  async deactivateAccount(reason) {
    try {
      const response = await apiService.post('/users/deactivate', {
        reason,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to deactivate account');
    }
  }
}

export default new UserService();
