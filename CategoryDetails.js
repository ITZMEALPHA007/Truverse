import React from 'react';
import { View, Text, SafeAreaView, FlatList, StyleSheet, Linking } from 'react-native';

export default function CategoryDetails({ route }) {
  const { category, articles } = route.params;

  const renderArticle = ({ item }) => (
    <View style={styles.article}>
      <Text style={styles.articleTitle}>{item.title}</Text>
      <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
        <Text style={styles.articleLink}>Read more...</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>{category.charAt(0).toUpperCase() + category.slice(1)} News</Text>
      <FlatList
        data={articles}
        renderItem={renderArticle}
        keyExtractor={item => item.url}
        contentContainerStyle={styles.articleList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  articleList: {
    paddingBottom: 10,
  },
  article: {
    marginBottom: 15,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  articleLink: {
    fontSize: 14,
    color: '#1e90ff',
  },
});
