// Splash.js
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';

export default function Splash({ onFinish }) {
  const fadeAnim = useRef(new Animated.Value(0)).current; // For fade-in/out
  const progressAnim = useRef(new Animated.Value(0)).current; // For progress bar

  useEffect(() => {
    // Fade in splash
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Animate progress bar over 3 seconds
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false, // width cannot use native driver
    }).start();

    // Fade out after 3 seconds and call onFinish
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start(() => onFinish());
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Interpolate progress width from 0% to 80% of screen width
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '80%'],
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Image
        source={require('./assets/logo.png')}
        style={styles.logo}
      />
      <Text style={styles.text}>Welcome to TruVerse</Text>
      <View style={styles.progressBackground}>
        <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E1E1E' },
  logo: { width: 150, height: 150, marginBottom: 20 },
  text: { fontSize: 24, color: '#fff', fontWeight: 'bold', marginBottom: 20 },
  progressBackground: {
    width: '50%',
    height: 10,
    backgroundColor: '#555',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
