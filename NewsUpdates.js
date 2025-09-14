// NewsUpdates.js
import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Dimensions,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import axios from "axios";

const { width } = Dimensions.get("window");

export default function NewsUpdates({ navigation }) {
  const [categories] = useState([
    "Business",
    "Entertainment",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ]);
  const [selectedCategory, setSelectedCategory] = useState("Business");
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async (category) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?category=${category.toLowerCase()}&country=us&apiKey=8cab81a4906240628316aa2d3a8e4edd`
      );
      setNews(response.data.articles || []);
    } catch (error) {
      console.log("Error fetching news:", error);
      setNews([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews(selectedCategory);
  }, [selectedCategory]);

  const renderNewsCard = ({ item }) => (
    <View style={styles.newsCard}>
      {item.urlToImage && (
        <Image source={{ uri: item.urlToImage }} style={styles.newsImage} />
      )}
      <View style={styles.newsTextContainer}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsDesc} numberOfLines={3}>
          {item.description || "Read more..."}
        </Text>
        <Text style={styles.newsSource}>{item.source.name}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔙 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#2979FF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>News & Updates</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Categories Horizontal Scroll */}
      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryBtn,
                selectedCategory === cat && { backgroundColor: "#2979FF" },
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && { color: "#fff" },
                ]}
              >
                {cat.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* News Section */}
      {loading ? (
        <ActivityIndicator size="large" color="#2979FF" style={{ marginTop: 20 }} />
      ) : news.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          No news found for this category.
        </Text>
      ) : (
        <FlatList
          data={news}
          renderItem={renderNewsCard}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3F2FD", paddingTop: 10 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#2979FF" },

  categoriesContainer: {
    height: 45,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#2979FF",
  },
  categoryText: { color: "#2979FF", fontWeight: "600", fontSize: 12 },

  newsCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    elevation: 3,
  },
  newsImage: { width: "100%", height: 180 },
  newsTextContainer: { padding: 10 },
  newsTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  newsDesc: { fontSize: 14, color: "#555", marginBottom: 5 },
  newsSource: { fontSize: 12, color: "#999" },
});
