import React, { useState, useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function TruSensei({ navigation }) {
  const [messages, setMessages] = useState([
    { id: "1", sender: "tru", text: "Hello! I'm TruSensei, how can I help you today?" },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef();

  const scrollToBottom = () => {
    setTimeout(() => flatListRef.current.scrollToEnd({ animated: true }), 100);
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now().toString(), sender: "user", text: inputText };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    scrollToBottom();

    simulateAIResponse(inputText);
  };

  const simulateAIResponse = (userInput) => {
    setIsTyping(true);
    const delay = Math.max(1000, Math.min(userInput.length * 50, 3000));

    setTimeout(() => {
      setIsTyping(false);
      const aiMessage = {
        id: Date.now().toString() + "ai",
        sender: "tru",
        text: generateAIReply(userInput),
      };
      setMessages((prev) => [...prev, aiMessage]);
      scrollToBottom();
    }, delay);
  };

  // --- Updated: Dynamic news validation ---
  const generateAIReply = (userInput) => {
    const newsDB = [
      { news: "Virat Kohli joins as a cast in the next Ant-Man movie", answer: false },
      { news: "Tesla ties up with European Union for mass EV production", answer: false },
      { news: "NASA successfully lands a rover on Mars", answer: true },
      { news: "Apple launches iPhone with solar-powered battery", answer: false },
    ];

    const match = newsDB.find(
      (item) => item.news.toLowerCase() === userInput.trim().toLowerCase()
    );

    if (match) {
      return match.answer
        ? `This news seems TRUE. ✅`
        : `This news seems FALSE. ❌`;
    }

    return "I couldn't verify this news. Please check a reliable source or try another news snippet.";
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";

    return (
      <View
        style={[
          styles.messageWrapper,
          isUser ? { justifyContent: "flex-end" } : { justifyContent: "flex-start" },
        ]}
      >
        {!isUser && <View style={[styles.avatar, { backgroundColor: "#B0BEC5" }]} />}

        <View
          style={[
            styles.messageContainer,
            isUser ? styles.userMessage : styles.truMessage,
          ]}
        >
          <Text style={[styles.messageText, isUser && { color: "#000" }]}>{item.text}</Text>

          {!isUser && item.id === "1" && (
            <View style={styles.optionButtons}>
              <TouchableOpacity style={styles.optionBtn} onPress={() => triggerOption("Fake News Identifier")}>
                <Text style={styles.optionText}>Fake News Identifier</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionBtn} onPress={() => triggerOption("Deepfake Detector")}>
                <Text style={styles.optionText}>Deepfake Detector</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionBtn} onPress={() => triggerOption("Image Analyzer")}>
                <Text style={styles.optionText}>Image Analyzer</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {isUser && (
          <View style={styles.avatar}>
            <Ionicons name="person" size={24} color="#4FC3F7" />
          </View>
        )}
      </View>
    );
  };

  const triggerOption = (optionName) => {
    const userMessage = { id: Date.now().toString(), sender: "user", text: optionName };
    setMessages((prev) => [...prev, userMessage]);
    scrollToBottom();

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const aiMessage = {
        id: Date.now().toString() + "ai",
        sender: "tru",
        text: `Processing "${optionName}"... Done!`,
      };
      setMessages((prev) => [...prev, aiMessage]);
      scrollToBottom();
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#2979FF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>TruSensei</Text>
        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10, paddingBottom: 10 }}
          showsVerticalScrollIndicator={false}
        />

        {isTyping && (
          <View style={styles.typingIndicator}>
            <ActivityIndicator size="small" color="#2979FF" />
            <Text style={{ marginLeft: 6 }}>TruSensei is typing...</Text>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TouchableOpacity style={{ marginHorizontal: 4 }}>
            <Ionicons name="camera" size={24} color="#2979FF" />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginHorizontal: 4 }}>
            <Ionicons name="attach" size={24} color="#2979FF" />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginHorizontal: 4 }}>
            <Ionicons name="globe" size={24} color="#2979FF" />
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity onPress={sendMessage}>
            <Ionicons name="send" size={28} color="#2979FF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 12,
    paddingTop: 40,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#2979FF" },
  chatContainer: { padding: 10, paddingBottom: 80 },
  messageContainer: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 20,
    marginBottom: 10,
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#E1F5FE",
  },
  truMessage: {
    backgroundColor: "#B0BEC5",
    alignSelf: "flex-start",
  },
  messageText: { fontSize: 16, color: "#fff" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  input: {
    flex: 1,
    backgroundColor: "#ECEFF1",
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    marginHorizontal: 8,
    color: "#000",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  messageWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 10,
  },
  optionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  optionBtn: {
    backgroundColor: "#4FC3F7",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginRight: 5,
    marginBottom: 5,
  },
  optionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  typingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
