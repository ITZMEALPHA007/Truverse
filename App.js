// App.js
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// Auth Screens
import Splash from "./Splash";
import RingLogin from "./Login";
import Signup from "./Signup";

// Main Screens
import Home from "./Home";
import Play from "./Play";
import Messages from "./Messages";
import Rewards from "./Rewards"; // Daily Rewards page
import NewsUpdates from "./NewsUpdates"; // News & Updates page
import CategoryDetails from "./CategoryDetails"; // News category details page
import StoryMode from "./Story"; // Story Mode page
import A1 from "./A1"; // Comic-style story page

const Stack = createStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        {/* Splash / Auth Flow */}
        <Stack.Screen name="Splash">
          {(props) => (
            <Splash
              {...props}
              onFinish={() => props.navigation.replace("Login")}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Login">
          {(props) => (
            <RingLogin
              {...props}
              onLogin={() => {
                setIsLoggedIn(true);
                props.navigation.replace("Home");
              }}
              onSignupPress={() => props.navigation.navigate("Signup")}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Signup">
          {(props) => (
            <Signup
              {...props}
              onSignup={() => props.navigation.replace("Login")}
              onBackPress={() => props.navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* Main App Screens */}
        <Stack.Screen name="Home">
          {(props) => (
            <Home
              {...props}
              onLogout={() => props.navigation.replace("Splash")}
              goToPlay={() => props.navigation.navigate("Play")}
              goToMessages={() => props.navigation.navigate("Messages")}
              goToRewards={() => props.navigation.navigate("Rewards")}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Play" component={Play} />
        <Stack.Screen name="Messages" component={Messages} />
        <Stack.Screen name="Rewards" component={Rewards} />

        {/* News & Updates */}
        <Stack.Screen name="NewsUpdates" component={NewsUpdates} />
        <Stack.Screen name="CategoryDetails" component={CategoryDetails} />

        {/* Story Mode */}
        <Stack.Screen name="StoryMode" component={StoryMode} />

        {/* Comic-style story page */}
        <Stack.Screen name="A1" component={A1} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
