import apiService from './apiService';

class BookingService {
  // Create new booking
  async createBooking(bookingData) {
    try {
      const response = await apiService.post('/bookings', bookingData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to create booking');
    }
  }

  // Get booking by ID
  async getBookingById(bookingId) {
    try {
      const response = await apiService.get(`/bookings/${bookingId}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get booking');
    }
  }

  // Update booking
  async updateBooking(bookingId, updateData) {
    try {
      const response = await apiService.put(`/bookings/${bookingId}`, updateData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update booking');
    }
  }

  // Cancel booking
  async cancelBooking(bookingId, reason) {
    try {
      const response = await apiService.post(`/bookings/${bookingId}/cancel`, {
        reason,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to cancel booking');
    }
  }

  // Rate booking
  async rateBooking(bookingId, rating, review) {
    try {
      const response = await apiService.post(`/bookings/${bookingId}/rate`, {
        rating,
        review,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to submit rating');
    }
  }

  // Get service pricing
  async getServicePricing(category, subcategory, serviceType, pincode) {
    try {
      const response = await apiService.get('/bookings/pricing', {
        category,
        subcategory,
        serviceType,
        pincode,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get pricing');
    }
  }
}

export default new BookingService();
