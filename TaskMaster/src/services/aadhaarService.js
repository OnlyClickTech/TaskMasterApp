import apiService from './apiService';

class AadhaarService {
  // Verify Aadhaar number
  async verifyAadhaar(aadhaarNumber) {
    try {
      const response = await apiService.post('/aadhaar/verify', {
        aadhaarNumber,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Aadhaar verification failed');
    }
  }

  // Get verification status
  async getVerificationStatus(verificationId) {
    try {
      const response = await apiService.get(`/aadhaar/status/${verificationId}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get verification status');
    }
  }
}

export default new AadhaarService();
