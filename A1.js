// A1.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  PanResponder,
  TouchableOpacity,
  Animated,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function A1() {
  const { width, height } = Dimensions.get("window");

  // Slides
  const pages = [
    require("./assets/act1.jpg"),
    require("./assets/act2.jpg"),
    require("./assets/act3.jpg"),
    require("./assets/act4.jpg"),
    require("./assets/act5.jpg"),
    require("./assets/act6.jpg"),
    require("./assets/act7.jpeg"),
  ];

  // Quiz data (one for each slide except last)
  const quizzes = [
    { question: "Do you think that the act of that man is correct either logically or ethically?", options: ["Yes", "No", "I Don't Know"], answer: "No" },
    { question: "How will you make sure that the message is true?", options: ["Check the news", "Ask to friends", "I don't care"], answer: "Check the news" },
    { question: "How will you convey the truth to that old lady?", options: ["Yell at her", "Educate her about the truth", "I'll let her to be dehydrated"], answer: "Educate her about the truth" },
    { question: "How cam you identify this news is fake?", options: ["Check the author name", "Ask to friends", "I don't know"], answer: "Check the author name" },
    { question: "Do you think uncle is guilty", options: ["Yes", "No", "I don't know"], answer: "No" },
    { question: "What did you learn from this story?", options: ["Importance of Media and Infromation Literacy", "Water is safe", "Believe everything lamely"], answer: "Importance of Media and Infromation Literacy" },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState("");

  // Navigation
  const goNext = () => {
    if (currentPage < pages.length - 1) {
      // Show quiz after each image (except last)
      if (currentPage < quizzes.length) {
        setShowQuiz(true);
      } else {
        setCurrentPage(currentPage + 1);
      }
    }
  };

  const goPrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  // Quiz submission
  const handleAnswer = (option) => {
    setSelectedOption(option);
    if (option === quizzes[currentPage].answer) {
      setFeedback("✅ Correct!");
      setTimeout(() => {
        setShowQuiz(false);
        setSelectedOption(null);
        setFeedback("");
        setCurrentPage(currentPage + 1);
      }, 1000);
    } else {
      setFeedback("❌ Try again!");
    }
  };

  // Swipe navigation
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 20,
      onPanResponderRelease: (_, gestureState) => {
        if (!showQuiz) {
          if (gestureState.dx < -50) goNext();
          if (gestureState.dx > 50) goPrev();
        }
      },
    })
  ).current;

  return (
    <SafeAreaView style={styles.container} {...panResponder.panHandlers}>
      {/* Show image */}
      {!showQuiz ? (
        <>
          <Image
            source={pages[currentPage]}
            style={[styles.image, { width: width * 0.98, height: height * 0.98 }]}
            resizeMode="contain"
          />

          {/* Navigation arrows */}
          <View style={styles.navContainer}>
            <TouchableOpacity
              onPress={goPrev}
              disabled={currentPage === 0}
              style={[styles.navButton, currentPage === 0 && { opacity: 0.3 }]}
            >
              <Ionicons name="arrow-back" size={40} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={goNext}
              disabled={currentPage === pages.length - 1}
              style={[styles.navButton, currentPage === pages.length - 1 && { opacity: 0.3 }]}
            >
              <Ionicons name="arrow-forward" size={40} color="#000" />
            </TouchableOpacity>
          </View>
        </>
      ) : (
        // Quiz Screen
        <View style={styles.quizContainer}>
          <View style={styles.quizCard}>
            <Text style={styles.quizQuestion}>{quizzes[currentPage].question}</Text>
            {quizzes[currentPage].options.map((option, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.optionButton,
                  selectedOption === option && {
                    backgroundColor: option === quizzes[currentPage].answer ? "#4CAF50" : "#E53935",
                  },
                ]}
                onPress={() => handleAnswer(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
            {feedback !== "" && <Text style={styles.feedback}>{feedback}</Text>}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" },
  image: { borderRadius: 10 },
  navContainer: {
    position: "absolute",
    bottom: 25,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
  },
  navButton: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  quizContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  quizCard: {
    backgroundColor: "#222",
    borderRadius: 15,
    padding: 20,
    width: "90%",
    elevation: 6,
  },
  quizQuestion: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  optionButton: {
    backgroundColor: "#333",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
  },
  optionText: { color: "#fff", fontSize: 18, textAlign: "center" },
  feedback: { color: "#fff", fontSize: 18, marginTop: 15, textAlign: "center" },
});
