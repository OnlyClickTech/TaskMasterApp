import apiService from './apiService';

class TaskmasterService {
  // Create taskmaster profile
  async createTaskmasterProfile(profileData) {
    try {
      const response = await apiService.post('/taskmasters', profileData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to create taskmaster profile');
    }
  }

  // Get all taskmasters with filters
  async getTaskmasters(params = {}) {
    try {
      const response = await apiService.get('/taskmasters', params);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get taskmasters');
    }
  }

  // Get taskmaster by ID
  async getTaskmasterById(taskmasterId) {
    try {
      const response = await apiService.get(`/taskmasters/${taskmasterId}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get taskmaster');
    }
  }

  // Update taskmaster profile
  async updateTaskmaster(taskmasterId, updateData) {
    try {
      const response = await apiService.put(`/taskmasters/${taskmasterId}`, updateData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update taskmaster');
    }
  }

  // Get nearby taskmasters
  async getNearbyTaskmasters(latitude, longitude, params = {}) {
    try {
      const response = await apiService.get('/taskmasters/nearby', {
        lat: latitude,
        lng: longitude,
        ...params,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get nearby taskmasters');
    }
  }

  // Get taskmaster jobs
  async getTaskmasterJobs(taskmasterId, params = {}) {
    try {
      const response = await apiService.get(`/taskmasters/${taskmasterId}/jobs`, params);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get jobs');
    }
  }

  // Get taskmaster statistics
  async getTaskmasterStats(taskmasterId) {
    try {
      const response = await apiService.get(`/taskmasters/${taskmasterId}/stats`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get statistics');
    }
  }

  // Search taskmasters by service
  async searchByService(category, location, params = {}) {
    try {
      const response = await apiService.get('/taskmasters', {
        category,
        city: location,
        ...params,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to search taskmasters');
    }
  }
}

export default new TaskmasterService();
