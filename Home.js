import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { AnimatedCircularProgress } from "react-native-circular-progress";

// Import Play page
import PlayPage from "./Play";

const { width, height } = Dimensions.get("window");

export default function Home({ navigation }) {
  const [activeTab, setActiveTab] = useState("home");
  const [expFill, setExpFill] = useState(new Animated.Value(0));

  // Daily Challenge state
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);

  const question = {
    text: "MIL mainly teaches us to?",
    options: [
      "Use media wisely",
      "Code apps",
      "Print newspapers",
      "Learn languages"
    ],
    correct: 0, // ✅ "Use media wisely"
  };


  const level = 32;
  const exp = 50;
  const maxExp = 100;

  useEffect(() => {
    Animated.timing(expFill, {
      toValue: (exp / maxExp) * 100,
      duration: 1200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, []);

  const leaderboard = [
    { id: 1, name: "Alice", rank: 1, color: "#FFD700" },
    { id: 2, name: "Bob", rank: 2, color: "#C0C0C0" },
    { id: 3, name: "Charlie", rank: 3, color: "#CD7F32" },
    { id: 4, name: "David", rank: 4, color: "#87CEFA" },
    { id: 5, name: "Eve", rank: 5, color: "#87CEFA" },
    { id: 6, name: "Frank", rank: 6, color: "#87CEFA" },
    { id: 7, name: "Grace", rank: 7, color: "#87CEFA" },
  ];

  const BOX_SIZE = width * 0.38;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <View style={styles.avatarPlaceholder} />
          <View style={styles.banner}>
            <Text style={styles.name}>Manoj Kumar</Text>
            <Text style={styles.rank}>🏆 Rank #12</Text>
          </View>
        </View>
        <View style={styles.coinsBox}>
          <Text style={styles.coins}>💰 1200</Text>
        </View>
      </View>

      {/* Separator */}
      <View style={{ height: 1, backgroundColor: "#ddd", marginVertical: 10 }} />

      {/* Body */}
      {activeTab === "home" && (
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          {/* Daily Challenge */}
          <LinearGradient
            colors={["#FFB74D", "#FF8A65"]}
            style={styles.dailyChallenge}
          >
            {!answered ? (
              <ScrollView
                style={{ width: "100%" }}
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={true}
              >
                <Text style={styles.dailyTitle}>🔥 Daily Challenge</Text>
                <Text style={styles.dailyDesc}>{question.text}</Text>

                {question.options.map((opt, idx) => {
                  const isSelected = selected === idx;
                  return (
                    <TouchableOpacity
                      key={idx}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginVertical: 10,
                        backgroundColor: "#fff", // white option container
                        paddingVertical: 14,
                        paddingHorizontal: 12,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: isSelected ? "#2979FF" : "#eee",
                        shadowColor: "#000",
                        shadowOpacity: 0.08,
                        shadowOffset: { width: 0, height: 2 },
                        shadowRadius: 4,
                        elevation: 3,
                      }}
                      onPress={() => {
                        setSelected(idx);
                        if (idx === question.correct) setAnswered(true);
                      }}
                    >
                      <Ionicons
                        name={isSelected ? "radio-button-on" : "radio-button-off"}
                        size={24}
                        color={isSelected ? "#2979FF" : "#888"}
                      />
                      <Text
                        style={{
                          marginLeft: 12,
                          fontSize: 17,
                          color: isSelected ? "#2979FF" : "#333",
                          fontWeight: isSelected ? "600" : "400",
                        }}
                      >
                        {opt}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            ) : (
              <View style={{ alignItems: "center", justifyContent: "center" }}>
                <Ionicons name="checkmark-circle" size={100} color="#2ECC71" />
                <Text
                  style={{
                    fontSize: 30,
                    fontWeight: "bold",
                    color: "#fff",
                    marginTop: 10,
                  }}
                >
                  Correct! 🎉
                </Text>
              </View>
            )}
          </LinearGradient>

          {/* Rank Board + Right Column */}
          <View style={styles.mainRow}>
            {/* Rank Board */}
            <View style={styles.rankBoard}>
              <Text style={styles.sectionTitle}>🏅 Rank Board</Text>
              <ScrollView
                style={{ maxHeight: 320 }}
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={true}
              >
                {leaderboard.map((user) => (
                  <View key={user.id} style={styles.rankCard}>
                    <View
                      style={[
                        styles.rankAvatar,
                        { backgroundColor: user.color },
                      ]}
                    />
                    <View>
                      <Text style={styles.rankName}>{user.name}</Text>
                      <Text style={styles.rankNum}>Rank #{user.rank}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>

            {/* Right Column */}
            <View style={styles.rightCol}>
              {/* EXP Tracker */}
              <View
                style={[styles.expBox, { width: BOX_SIZE, height: BOX_SIZE }]}
              >
                <AnimatedCircularProgress
                  size={BOX_SIZE * 0.7}
                  width={12}
                  fill={expFill}
                  tintColor="#00C853"
                  backgroundColor="#BBDEFB"
                  rotation={0}
                  lineCap="round"
                >
                  {() => (
                    <View style={styles.expContent}>
                      <Text style={styles.expText}>
                        {exp} / {maxExp}
                      </Text>
                      <Text style={styles.levelText}>Lv. {level}</Text>
                    </View>
                  )}
                </AnimatedCircularProgress>
              </View>

              {/* Daily Rewards */}
              <TouchableOpacity
                style={[
                  styles.dailyRewards,
                  {
                    width: BOX_SIZE,
                    height: BOX_SIZE,
                    backgroundColor: "#FFF3E0",
                  },
                ]}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("Rewards")} // ✅ Added navigation
              >
                <Text style={[styles.smallBoxTitle, { color: "#FF6D00" }]}>
                  🎁 Daily Rewards
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      )}

      {activeTab === "play" && <PlayPage setActiveTab={setActiveTab} />}

      <TouchableOpacity
        style={styles.floatingCommunity}
        onPress={() => navigation.navigate("Messages")}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Bottom Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => setActiveTab("home")}>
          <Ionicons
            name={activeTab === "home" ? "home" : "home-outline"}
            size={activeTab === "home" ? 30 : 26}
            color={activeTab === "home" ? "#2979FF" : "#888"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("store")}>
          <Ionicons
            name={activeTab === "store" ? "cart" : "cart-outline"}
            size={activeTab === "store" ? 30 : 26}
            color={activeTab === "store" ? "#2979FF" : "#888"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("play")}>
          <Ionicons
            name={activeTab === "play" ? "play-circle" : "play-circle-outline"}
            size={activeTab === "play" ? 36 : 32}
            color={activeTab === "play" ? "#FF5722" : "#888"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("guild")}>
          <Ionicons
            name={activeTab === "guild" ? "people" : "people-outline"}
            size={activeTab === "guild" ? 30 : 26}
            color={activeTab === "guild" ? "#2979FF" : "#888"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("profile")}>
          <Ionicons
            name={activeTab === "profile" ? "person" : "person-outline"}
            size={activeTab === "profile" ? 30 : 26}
            color={activeTab === "profile" ? "#2979FF" : "#888"}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3F2FD" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 15,
    paddingTop: 30,
  },
  profileRow: { flexDirection: "row", alignItems: "center" },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#ccc",
    marginRight: 10,
  },
  banner: {
    backgroundColor: "#E0F7FA",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    marginTop: 8,
  },
  name: { fontSize: 16, fontWeight: "bold" },
  rank: { fontSize: 14, color: "#666" },
  coinsBox: {
    backgroundColor: "#FFCC80",
    marginVertical: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  coins: { fontSize: 14, fontWeight: "bold", color: "#333" },

  body: { flex: 1, paddingHorizontal: 10 },

  dailyChallenge: {
    height: height * 0.35,  // fixed box height
    borderRadius: 15,
    marginBottom: 15,
    justifyContent: "flex-start", // allow scroll content
    alignItems: "center",
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },

  dailyTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  dailyDesc: { fontSize: 16, color: "#fff", textAlign: "center", marginVertical: 10 },

  mainRow: { flexDirection: "row", justifyContent: "space-between" },

  rankBoard: {
    width: width * 0.55,
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  rankCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 3,
    elevation: 3,
    backgroundColor: "#fff",
  },
  rankAvatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  rankName: { fontWeight: "600", fontSize: 16 },
  rankNum: { color: "#666" },

  rightCol: {
    width: width * 0.4,
    justifyContent: "flex-start",
    alignItems: "center",
    rowGap: 15,
  },
  expBox: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
    backgroundColor: "#E3F2FD",
  },
  expContent: { alignItems: "center" },
  expText: { fontSize: 16, fontWeight: "bold" },
  levelText: { fontSize: 14, color: "#666", marginTop: 4 },

  dailyRewards: {
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  smallBoxTitle: { fontWeight: "600", fontSize: 14 },

  floatingCommunity: {
    position: "absolute",
    bottom: 60,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2979FF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 6,
  },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
});
