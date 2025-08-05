import { ScrollView, StyleSheet, RefreshControl } from "react-native";
import { useState, useEffect } from "react";
import Header from "../../../../../components/Home/Header";
import Info from "../../../../../components/Home/Info";
import Data from "../../../../../components/Home/Data";
import { useAuth } from "../../../../../context/AuthProvider";
import userService from "../../../../../services/userService";
import bookingService from "../../../../../services/bookingService";

export default function Home() {
  const { user } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, bookingsResponse] = await Promise.all([
        userService.getUserStats(),
        userService.getUserBookings()
      ]);

      if (statsResponse.success) {
        setUserStats(statsResponse.data);
      }

      if (bookingsResponse.success) {
        // Get the 5 most recent bookings
        setRecentBookings(bookingsResponse.data.bookings.slice(0, 5));
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Header user={user} />
      <Info userStats={userStats} isLoading={isLoading} />
      <Data 
        recentBookings={recentBookings} 
        userStats={userStats}
        isLoading={isLoading} 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  }
});
