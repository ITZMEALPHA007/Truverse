// Story.js
import React, { useRef, useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
  Platform,
  TouchableOpacity,
  TouchableNativeFeedback,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 30;

const acts = [
  { id: 1, name: "Act-I", locked: false },
  { id: 2, name: "Act-II", locked: true },
  { id: 3, name: "Act-III", locked: true },
  { id: 4, name: "Act-IV", locked: true },
  { id: 5, name: "Act-V", locked: true },
];

function StoryCard({ act, onPress, stars }) {
  const isLocked = act.locked;

  // shimmer animation
  const shimmerAnim = useRef(new Animated.Value(-1)).current;
  useEffect(() => {
    if (isLocked) {
      Animated.loop(
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        })
      ).start();
    }
  }, [isLocked]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: [-CARD_WIDTH, CARD_WIDTH],
  });

  // press scale animation
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const handlePressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  const handlePressOut = () =>
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

  const CardContent = (
    <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
      {!isLocked ? (
        <View style={styles.cardTop}>
          <View style={styles.introContainer}>
            <Text style={styles.introText}>INTRODUCTION</Text>
          </View>
        </View>
      ) : (
        <LinearGradient
          colors={["#B0BEC5", "#90A4AE"]}
          start={[0, 0]}
          end={[1, 1]}
          style={styles.cardTopLocked}
        >
          <Ionicons
            name="lock-closed"
            size={50}
            color="#fff"
            style={styles.lockIcon}
          />
          <Animated.View
            style={[styles.shimmer, { transform: [{ translateX }] }]}
          />
        </LinearGradient>
      )}

      <View style={styles.cardBottom}>
        <Text
          style={[styles.cardText, { color: isLocked ? "#555" : "#000" }]}
        >
          {isLocked ? "To be unlocked soon" : act.name}
        </Text>

        {/* ⭐ Stars only if unlocked */}
        {!isLocked && (
          <View style={styles.starsRow}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < stars ? "star" : "star-outline"}
                size={22}
                color="#FBC02D"
                style={{ marginHorizontal: 2 }}
              />
            ))}
          </View>
        )}
      </View>
    </Animated.View>
  );

  if (isLocked) return <View>{CardContent}</View>;

  if (Platform.OS === "android") {
    return (
      <TouchableNativeFeedback
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        background={TouchableNativeFeedback.Ripple(
          "rgba(255,255,255,0.3)",
          false
        )}
      >
        {CardContent}
      </TouchableNativeFeedback>
    );
  } else {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {CardContent}
      </TouchableOpacity>
    );
  }
}

export default function StoryMode() {
  const navigation = useNavigation();
  const route = useRoute();

  // track stars (default 0)
  const [stars, setStars] = useState(0);

  // update stars when coming back from A1
  useEffect(() => {
    if (route.params?.stars !== undefined) {
      setStars(route.params.stars);
    }
  }, [route.params?.stars]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#2979FF" />
        </TouchableOpacity>
        <Text style={styles.title}>Story Mode</Text>

        {/* ❤️ Hearts counter fixed at 5 */}
        <View style={styles.heartsContainer}>
          {[...Array(5)].map((_, i) => (
            <Ionicons
              key={i}
              name="heart"
              size={22}
              color="#E53935"
              style={{ marginHorizontal: 1 }}
            />
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.cardsContainer}>
        {acts.map((act) => (
          <StoryCard
            key={act.id}
            act={act}
            stars={stars}
            onPress={() => {
              if (!act.locked && act.id === 1) {
                navigation.navigate("A1", { stars }); // pass stars
              }
            }}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3F2FD" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingTop: 10, // ⬅️ moved further down
    paddingBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2979FF",
    marginLeft: 15,
    flex: 1,
  },
  heartsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cardsContainer: { padding: 15, paddingBottom: 30 },
  card: {
    width: "100%",
    height: 180,
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },
  cardTop: { flex: 2, position: "relative" },
  cardTopLocked: {
    flex: 2,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
  },
  introContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  introText: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  lockIcon: { position: "absolute", alignSelf: "center" },
  cardBottom: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: { fontSize: 18, fontWeight: "bold", textAlign: "center" },
  starsRow: {
    flexDirection: "row",
    marginTop: 5,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
});
