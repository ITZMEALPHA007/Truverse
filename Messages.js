// Messages.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import TruSensei from "./Trusensei"; // TruSensei.js
import News from "./NewsUpdates"; // <--- Import your News.js screen

const { height, width } = Dimensions.get("window");

export default function Messages({ navigation }) {
  const [messages, setMessages] = useState([
    { id: 1, name: "Alice", lastMsg: "Hey, how are you?", avatar: "https://randomuser.me/api/portraits/women/1.jpg", unread: true },
    { id: 2, name: "Bob", lastMsg: "Check out the new update!", avatar: "https://randomuser.me/api/portraits/men/2.jpg", unread: false },
    { id: 3, name: "Charlie", lastMsg: "Let's catch up tomorrow!", avatar: "https://randomuser.me/api/portraits/men/3.jpg", unread: true },
    { id: 4, name: "David", lastMsg: "Project deadline is near.", avatar: "https://randomuser.me/api/portraits/men/4.jpg", unread: false },
    { id: 5, name: "Eva", lastMsg: "Don’t forget the meeting!", avatar: "https://randomuser.me/api/portraits/women/5.jpg", unread: true },
    { id: 6, name: "Frank", lastMsg: "Long time no see!", avatar: "https://randomuser.me/api/portraits/men/6.jpg", unread: false },
    { id: 7, name: "Grace", lastMsg: "Can you share the notes?", avatar: "https://randomuser.me/api/portraits/women/7.jpg", unread: true },
    { id: 8, name: "Henry", lastMsg: "Thanks for your help!", avatar: "https://randomuser.me/api/portraits/men/8.jpg", unread: false },
  ]);

  const bottomCards = [
    { name: "News & Updates", icon: "newspaper" },
    { name: "TruSensei", icon: "school" },
  ];

  const [activeTab, setActiveTab] = useState("main"); // "main" for messages + bottomCards, "tru" for TruSensei, "news" for News

  const markAsRead = (id) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, unread: false } : msg
      )
    );
  };

  if (activeTab === "tru") {
    return <TruSensei navigation={{ goBack: () => setActiveTab("main") }} />;
  }

  if (activeTab === "news") {
    return <News navigation={{ goBack: () => setActiveTab("main") }} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔙 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={{ width: 26 }} /> 
      </View>

      {/* 📩 Messages Section */}
      <View style={styles.messagesBox}>
        <ScrollView showsVerticalScrollIndicator={true}>
          {messages.map((msg) => (
            <TouchableOpacity
              key={msg.id}
              style={[styles.card, msg.unread && styles.unreadCard]}
              activeOpacity={0.8}
              onPress={() => markAsRead(msg.id)}
            >
              <View style={styles.avatarWrapper}>
                <Image source={{ uri: msg.avatar }} style={styles.avatar} />
                {msg.unread && <View style={styles.redDot} />}
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.name}>{msg.name}</Text>
                <Text style={styles.lastMsg}>{msg.lastMsg}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 📌 Bottom Cards */}
      <View style={styles.bottomCards}>
        {bottomCards.map((card, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.hCard}
            activeOpacity={0.8}
            onPress={() => {
              if (card.name === "TruSensei") setActiveTab("tru");
              if (card.name === "News & Updates") setActiveTab("news"); // <--- Open News.js
            }}
          >
            <Ionicons name={card.icon} size={28} color="#FF5722" />
            <Text style={styles.cardText}>{card.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

// ...rest of your styles remain unchanged


const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#E3F2FD" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    marginTop:20,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold" },

  messagesBox: {
    height: height * 0.5,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  unreadCard: {
    backgroundColor: "#ffecec",
  },
  avatarWrapper: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
  },
  redDot: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "red",
    borderWidth: 2,
    borderColor: "#fff",
  },
  textContainer: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  lastMsg: { fontSize: 14, color: "#555", marginTop: 2 },

  bottomCards: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  hCard: {
    width: (width - 50) / 2,
    height: height * 0.22,
    backgroundColor: "#fff",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  cardText: {
    marginTop: 8,
    fontWeight: "600",
    fontSize: 15,
    textAlign: "center",
  },
});
