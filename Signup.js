import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Animated, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function Signup({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const emailAnim = useRef(new Animated.Value(0)).current;
  const passAnim = useRef(new Animated.Value(0)).current;
  const confirmAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = (anim) => {
    Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: false }).start();
  };

  const handleBlur = (anim) => {
    Animated.timing(anim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(password);
  };

  const handleSignup = () => {
    if (!email || !password || !confirmPassword) return Alert.alert('Error', 'Please fill all fields');
    if (!validateEmail(email)) return Alert.alert('Error', 'Invalid email');
    if (!validatePassword(password)) return Alert.alert('Error', 'Password must be 8+ chars with upper, lower, number, special');
    if (password !== confirmPassword) return Alert.alert('Error', 'Passwords do not match');

    Alert.alert('Success', 'Account created successfully!');
    onBackToLogin && onBackToLogin(); // Navigate back to login
  };

  const emailBorder = emailAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.4)', '#4c6ef5'],
  });

  const passBorder = passAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.4)', '#4c6ef5'],
  });

  const confirmBorder = confirmAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.4)', '#4c6ef5'],
  });

  return (
    <ImageBackground
      source={require('./assets/bg.jpeg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.form}>
        <Text style={styles.header}>Signup</Text>

        <Animated.View style={{ ...styles.inputWrapper, borderColor: emailBorder }}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={email}
            onChangeText={setEmail}
            onFocus={() => handleFocus(emailAnim)}
            onBlur={() => handleBlur(emailAnim)}
          />
        </Animated.View>

        <Animated.View style={{ ...styles.inputWrapper, borderColor: passBorder }}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="rgba(255,255,255,0.7)"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onFocus={() => handleFocus(passAnim)}
            onBlur={() => handleBlur(passAnim)}
          />
        </Animated.View>

        {/* ✅ Confirm Password Field */}
        <Animated.View style={{ ...styles.inputWrapper, borderColor: confirmBorder }}>
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="rgba(255,255,255,0.7)"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onFocus={() => handleFocus(confirmAnim)}
            onBlur={() => handleBlur(confirmAnim)}
          />
        </Animated.View>

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <LinearGradient
            colors={['#4c6ef5', '#15aabf']}
            start={[0,0]}
            end={[1,1]}
            style={styles.gradient}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.links}>
          <TouchableOpacity onPress={() => onBackToLogin && onBackToLogin()}>
            <Text style={styles.link}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex:1, justifyContent:'center', alignItems:'center' },
  form: {
    width: width*0.85,
    padding:30,
    borderRadius:25,
    backgroundColor:'rgba(255,255,255,0.15)',
    alignItems:'center',
  },
  header: { fontSize:28, fontWeight:'bold', marginBottom:25, textAlign:'center', color:'#fff' },
  inputWrapper: {
    width:'100%',
    borderWidth:2,
    borderRadius:12,
    marginBottom:20,
  },
  input:{
    width:'100%',
    height:50,
    paddingHorizontal:15,
    fontSize:16,
    color:'#fff',
    backgroundColor:'rgba(255,255,255,0.1)',
    borderRadius:10,
  },
  button:{ width:'100%', height:50, borderRadius:12, overflow:'hidden', marginBottom:20 },
  gradient:{ flex:1, justifyContent:'center', alignItems:'center' },
  buttonText:{ color:'#fff', fontSize:18, fontWeight:'bold' },
  links:{ flexDirection:'row', justifyContent:'center', width:'100%' },
  link:{ color:'#fff', textDecorationLine:'underline' },
});
