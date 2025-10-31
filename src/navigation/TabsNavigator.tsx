import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/tabs/HomeScreen";
import { screenNames } from "./screenNames";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { screenWidth } from "../constants/constants";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../constants/styles";
import SearchScreen from "../screens/tabs/SearchScreen";
import ProfileScreen from "../screens/tabs/ProfileScreen";

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  return (
    <View style={{ ...styles.tabBarContainer, bottom: insets.bottom + 10 }}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          let icon;
          switch (label) {
            case screenNames.home:
              icon = (
                <Feather
                  name="home"
                  size={18}
                  color={isFocused ? theme.colors.white : theme.colors.grey3}
                />
              );
              break;
            case screenNames.profile:
              icon = (
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={isFocused ? theme.colors.white : theme.colors.grey3}
                />
              );
              break;
            case screenNames.search:
              icon = (
                <Ionicons
                  name="search-outline"
                  size={18}
                  color={isFocused ? theme.colors.white : theme.colors.grey3}
                />
              );
          }

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={{
                flex: 1,
                height: "100%",
                backgroundColor: isFocused
                  ? theme.colors.primary
                  : "transparent",
                borderRadius: 50,
                ...globalStyles.allCenter,
              }}
            >
              {icon}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        animation: "shift",
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name={screenNames.home} component={HomeScreen} />
      <Tab.Screen name={screenNames.search} component={SearchScreen} />

      <Tab.Screen name={screenNames.profile} component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabsNavigator;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  tabBarContainer: {
    position: "absolute",
    // bottom: 20,
    left: 20,
    right: 20,
    alignItems: "center",
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    borderRadius: 50,
    paddingVertical: 3,
    height: 50,
    paddingHorizontal: 3,
    width: screenWidth * 0.7,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
});
