import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableWithoutFeedback,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import StoryMode from "./Story";

export default function Play({ setActiveTab }) {
  const { width } = Dimensions.get("window");
  const CARD_SIZE = (width - 40) / 2;

  const [currentScreen, setCurrentScreen] = useState("main");
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef({}).current;

  const modes = [
    { id: 1, name: "Story", icon: "book", locked: false },
    { id: 2, name: "Multiplayer", icon: "people", locked: false },
    { id: 3, name: "Training", icon: "school", locked: false },
    { id: 4, name: "Play with a friend", icon: "person-add", locked: false },
    { id: 5, name: "To be unlocked soon", icon: "lock-closed", locked: true },
    { id: 6, name: "To be unlocked soon", icon: "lock-closed", locked: true },
  ];

  // Initialize scale animations for each unlocked card
  modes.forEach((mode) => {
    if (!scaleAnim[mode.id]) scaleAnim[mode.id] = new Animated.Value(1);
  });

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleCardPress = (mode) => {
    if (!mode.locked) {
      // Scale animation
      Animated.sequence([
        Animated.timing(scaleAnim[mode.id], {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim[mode.id], {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (mode.name === "Story") setCurrentScreen("story");
      });
    }
  };

  if (currentScreen === "story") {
    return <StoryMode navigation={{ goBack: () => setCurrentScreen("main") }} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableWithoutFeedback onPress={() => setActiveTab("home")}>
          <Ionicons name="arrow-back" size={28} color="#2979FF" />
        </TouchableWithoutFeedback>
        <Text style={styles.headerTitle}>Choose Mode</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>
        {modes.map((mode) => {
          const shimmerStyle = {
            transform: [
              {
                translateX: shimmerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-CARD_SIZE, CARD_SIZE],
                }),
              },
            ],
          };

          return (
            <TouchableWithoutFeedback
              key={mode.id}
              onPress={() => handleCardPress(mode)}
            >
              <Animated.View
                style={[
                  { transform: [{ scale: !mode.locked ? scaleAnim[mode.id] : 1 }] },
                ]}
              >
                <LinearGradient
                  colors={mode.locked ? ["#B0BEC5", "#90A4AE"] : ["#4FC3F7", "#0288D1"]}
                  start={[0, 0]}
                  end={[1, 1]}
                  style={[styles.card, { width: CARD_SIZE, height: CARD_SIZE }]}
                >
                  {/* Top colored area */}
                  <View style={styles.topBlue}>
                    <Ionicons name={mode.icon} size={50} color="#fff" />
                    {mode.locked && (
                      <Animated.View
                        style={[
                          StyleSheet.absoluteFill,
                          { backgroundColor: "#ffffff50" },
                          shimmerStyle,
                        ]}
                      />
                    )}
                  </View>
                  {/* Bottom white overlay */}
                  <View style={styles.bottomWhite}>
                    <Text
                      style={[
                        styles.cardText,
                        { color: mode.locked ? "#555" : "#000" },
                      ]}
                    >
                      {mode.name}
                    </Text>
                  </View>
                </LinearGradient>
              </Animated.View>
            </TouchableWithoutFeedback>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3F2FD", padding: 10 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#2979FF" },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },
  topBlue: {
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomWhite: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
