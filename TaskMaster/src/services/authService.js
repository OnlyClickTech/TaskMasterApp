import apiService from './apiService';
import smsService from './smsService';
import { DEV_CONFIG, isDevelopment, simulateDelay } from '../config/development';

class AuthService {
  // Register user
  async register(userData) {
    try {
      const response = await apiService.post('/auth/register', userData);
      if (response.success && response.token) {
        await apiService.setAuthToken(response.token);
      }
      return response;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  // Login with password
  async login(phoneNumber, password) {
    try {
      const response = await apiService.post('/auth/login', {
        phoneNumber,
        password,
      });
      
      if (response.success && response.token) {
        await apiService.setAuthToken(response.token);
      }
      
      return response;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  // Request OTP for login
  async requestOTPLogin(phoneNumber) {
    try {
      // Validate phone number
      if (!smsService.isValidPhoneNumber(phoneNumber)) {
        throw new Error('Please enter a valid phone number');
      }

      const formattedPhone = smsService.formatPhoneNumber(phoneNumber);
      
      // Check if development mode
      if (__DEV__) {
        // In development, generate and send OTP via SMS service
        const otp = smsService.generateOTP(4);
        const smsResult = await smsService.sendOTP(formattedPhone, otp, 'login');
        
        if (smsResult.success) {
          return {
            success: true,
            message: `OTP sent to ${formattedPhone} (Dev Mode: Check console)`,
            data: {
              phoneNumber: formattedPhone,
              otpSent: true,
              expiresIn: 600, // 10 minutes
              provider: 'development',
              // In development, include the OTP for easy testing
              devOTP: otp
            }
          };
        } else {
          throw new Error(smsResult.error || 'Failed to send OTP');
        }
      }

      // Production mode - call backend API
      const response = await apiService.post('/auth/login/otp', {
        phoneNumber: formattedPhone,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to send OTP');
    }
  }

  // Verify OTP
  async verifyOTP(phoneNumber, otp, purpose = 'login') {
    try {
      const formattedPhone = smsService.formatPhoneNumber(phoneNumber);
      
      // Check if development mode
      if (__DEV__) {
        // In development, verify against stored OTP
        const verificationResult = await smsService.verifyOTP(formattedPhone, otp);
        
        if (verificationResult.success) {
          // Generate a mock user and token for development
          const mockUser = DEV_CONFIG.MOCK_USER;
          const mockToken = 'dev_token_' + Date.now();
          await apiService.setAuthToken(mockToken);
          
          return {
            success: true,
            message: 'OTP verified successfully',
            token: mockToken,
            data: {
              user: mockUser
            }
          };
        } else {
          throw new Error(verificationResult.error || 'Invalid OTP');
        }
      }

      // Production mode - call backend API
      const response = await apiService.post('/auth/verify-otp', {
        phoneNumber: formattedPhone,
        otp,
        purpose,
      });
      
      if (response.success && response.token) {
        await apiService.setAuthToken(response.token);
      }
      
      return response;
    } catch (error) {
      throw new Error(error.message || 'OTP verification failed');
    }
  }

  // Get current user
  async getCurrentUser() {
    try {
      // Check if development mode
      if (__DEV__) {
        // In development, return mock user if we have a token
        const token = await apiService.getAuthToken();
        if (token && token.startsWith('dev_token_')) {
          await simulateDelay(300);
          return {
            success: true,
            data: {
              user: DEV_CONFIG.MOCK_USER
            }
          };
        } else {
          throw new Error('No valid token found');
        }
      }

      // Production mode - call backend API
      const response = await apiService.get('/auth/me');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get user data');
    }
  }

  // Logout
  async logout() {
    try {
      await apiService.post('/auth/logout');
      await apiService.removeAuthToken();
      return { success: true };
    } catch (error) {
      // Even if API call fails, remove local token
      await apiService.removeAuthToken();
      return { success: true };
    }
  }

  // Forgot password
  async forgotPassword(phoneNumber) {
    try {
      const response = await apiService.post('/auth/forgot-password', {
        phoneNumber,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to send reset OTP');
    }
  }

  // Reset password
  async resetPassword(phoneNumber, otp, newPassword) {
    try {
      const response = await apiService.post('/auth/reset-password', {
        phoneNumber,
        otp,
        newPassword,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Password reset failed');
    }
  }

  // Check if user is authenticated
  async isAuthenticated() {
    try {
      const token = await apiService.getAuthToken();
      if (!token) return false;
      
      // In development mode, just check if we have a dev token
      if (__DEV__ && token.startsWith('dev_token_')) {
        return true;
      }
      
      // In production, verify with backend
      if (!__DEV__) {
        const response = await this.getCurrentUser();
        return response.success;
      }
      
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default new AuthService();
