import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  SafeAreaView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const CARD_SIZE = width / 3 - 20;

const initialRewards = [
  { day: 1, status: "claimed", description: "100 Coins" },
  { day: 2, status: "missed", description: "50 Coins" },
  { day: 3, status: "claim", description: "Special Gift" },
  { day: 4, status: "locked", description: "Coming Soon" },
  { day: 5, status: "locked", description: "Coming Soon" },
  { day: 6, status: "locked", description: "Coming Soon" },
  { day: 7, status: "locked", description: "Coming Soon" },
  { day: 8, status: "locked", description: "Coming Soon" },
  { day: 9, status: "locked", description: "Coming Soon" },
];

export default function Rewards({ navigation }) {
  const [rewards, setRewards] = useState(initialRewards);

  const claimReward = (day) => {
    const updated = rewards.map((r) =>
      r.day === day ? { ...r, status: "claimed" } : r
    );
    setRewards(updated);
    Alert.alert("Reward Claimed!", `You have claimed Day ${day}'s reward 🎉`);
  };

  const completedDays = rewards.filter((r) => r.status === "claimed").length;

  const renderItem = ({ item }) => {
    let colors = ["#ccc", "#aaa"];
    let iconName = "gift";

    switch (item.status) {
      case "claimed":
        colors = ["#B0BEC5", "#90A4AE"];
        iconName = "checkmark-circle";
        break;
      case "missed":
        colors = ["#E57373", "#EF5350"];
        iconName = "close-circle";
        break;
      case "claim":
        colors = ["#FFB74D", "#FF9800"];
        iconName = "gift";
        break;
      case "locked":
        colors = ["#CFD8DC", "#B0BEC5"];
        iconName = "lock-closed";
        break;
    }

    return (
      <LinearGradient colors={colors} style={styles.card} start={[0,0]} end={[1,1]}>
        <Ionicons name={iconName} size={40} color="#fff" />
        <Text style={styles.dayText}>Day {item.day}</Text>
        <Text style={styles.descText}>{item.description}</Text>

        {item.status === "claim" && (
          <TouchableOpacity
            style={styles.claimButton}
            onPress={() => claimReward(item.day)}
          >
            <Text style={styles.claimText}>Claim Now</Text>
          </TouchableOpacity>
        )}
      </LinearGradient>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        {/* Header + Back Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daily Rewards</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Bluish Progress Banner */}
        <LinearGradient
          colors={["#4FC3F7", "#0288D1"]}
          start={[0, 0]}
          end={[1, 1]}
          style={styles.progressBanner}
        >
          <Text style={styles.progressTitle}>🎯 Daily Login Progress</Text>
          <Text style={styles.progressText}>
            You have completed {completedDays} / {rewards.length} days
          </Text>
          <Text style={styles.motivationText}>
            Keep logging in daily to earn exciting rewards!
          </Text>
        </LinearGradient>

        <FlatList
          data={rewards}
          renderItem={renderItem}
          keyExtractor={(item) => item.day.toString()}
          numColumns={3}
          contentContainerStyle={styles.grid}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 20,
    marginTop:40,
  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#333" },
  progressBanner: {
    marginHorizontal: 15,
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 5,
  },
  progressTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 8 },
  progressText: { fontSize: 14, fontWeight: "600", color: "#fff", marginBottom: 4 },
  motivationText: { fontSize: 12, color: "#E0F7FA" },
  grid: { justifyContent: "center", paddingHorizontal: 10 },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE + 20,
    margin: 5,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  dayText: { marginTop: 8, fontSize: 16, fontWeight: "600", color: "#fff" },
  descText: { fontSize: 12, color: "#fff", marginTop: 4, textAlign: "center" },
  claimButton: {
    marginTop: 8,
    backgroundColor: "#fff",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  claimText: { color: "#FF9800", fontWeight: "bold", fontSize: 12 },
});
