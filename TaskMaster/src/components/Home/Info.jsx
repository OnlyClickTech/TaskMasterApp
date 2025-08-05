import { Image, StyleSheet, Text, View, ActivityIndicator } from "react-native";
import React from "react";
import useDimension from "../../hooks/useDimensions";
import { useAuth } from "../../context/AuthProvider";

export default function Info({ userStats, isLoading }) {
  const { screenHeight, screenWidth } = useDimension();
  const { user } = useAuth();
  
  const styles = StyleSheet.create({
    container: {
      height: screenHeight * 0.25,
      top: 10,
      width: "100%",
      paddingHorizontal: 10,
    },
    infoContainer: {
      top: 9,
      height: "50%",
      width: "100%",
      flexDirection: "row",
    },
    profileImage: {
      height: "100%",
      width: "30%",
      justifyContent: "center",
      alignItems: "center",
    },
    info: {
      height: "100%",
      width: "70%",
      justifyContent: "space-around",
    },
    loadingContainer: {
      height: "50%",
      justifyContent: "center",
      alignItems: "center",
    }
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const displayName = user?.name || user?.fullName || "Taskmaster";
  const profileImageUri = user?.profileImage || user?.avatar || "https://via.placeholder.com/70";
  const primaryService = user?.services?.[0] || "General Services";
  const userIdDisplay = user?.taskmasterId || user?._id?.slice(-6) || "TM001";
  const rating = userStats?.averageRating || user?.rating || 0;
  const reviewCount = userStats?.totalReviews || user?.totalReviews || 0;

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={{ fontSize: 25, fontWeight: "500" }}>{getGreeting()}, Taskmaster</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3898b3" />
          <Text style={{ marginTop: 10, color: "#666" }}>Loading profile...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 25, fontWeight: "500" }}>{getGreeting()}, {displayName}</Text>
      <View style={styles.infoContainer}>
        <View style={styles.profileImage}>
          <Image
            source={{ uri: profileImageUri }}
            style={{ height: 70, width: 70, borderRadius: 35 }}
            onError={() => console.log('Failed to load profile image')}
          />
        </View>
        <View style={styles.info}>
          <View style={{ flexDirection: "row" }}>
            <Text>Task Master Name: </Text>
            <Text style={{ fontWeight: "bold", left: 10 }}>{displayName}</Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Text>Task Master ID: </Text>
            <Text style={{ fontWeight: "bold", left: 10 }}>{userIdDisplay}</Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Text>Primary Service: </Text>
            <Text style={{ fontWeight: "bold", left: 10, color: "#3898b3" }}>
              {primaryService}
            </Text>
          </View>
        </View>
      </View>
      <Text style={{ top: 15 }}>
        {rating.toFixed(1)} ⭐️ {"("}
        {reviewCount}+ reviews{")"}
      </Text>
    </View>
  );
}
