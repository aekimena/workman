import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screenNames } from "./screenNames";
import Applications from "../screens/profile/Applications";
import SentApplications from "../screens/profile/SentApplications";
import ReceivedApplications from "../screens/profile/ReceivedApplications";
import WalletScreen from "../screens/profile/WalletScreen";
import PostJobScreen from "../screens/home/PostJobScreen";

const Stack = createNativeStackNavigator();

const ScreensNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Group
        screenOptions={{ animation: "slide_from_right", headerShown: false }}
      >
        <Stack.Screen
          name={screenNames.applications}
          component={Applications}
        />
        <Stack.Screen
          name={screenNames.sentApplications}
          component={SentApplications}
        />
        <Stack.Screen
          name={screenNames.receivedApplications}
          component={ReceivedApplications}
        />
      </Stack.Group>
      <Stack.Group
        screenOptions={{ animation: "slide_from_right", headerShown: false }}
      >
        <Stack.Screen name={screenNames.wallet} component={WalletScreen} />
      </Stack.Group>
      <Stack.Group
        screenOptions={{ animation: "slide_from_right", headerShown: false }}
      >
        <Stack.Screen name={screenNames.postJob} component={PostJobScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default ScreensNavigator;

const styles = StyleSheet.create({});
