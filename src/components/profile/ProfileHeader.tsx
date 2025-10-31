import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { globalStyles } from "../../constants/styles";
import { useTheme } from "@rneui/themed";
import Feather from "@expo/vector-icons/Feather";
import { LabelText } from "../LabelText";

export const ProfileHeader = () => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        paddingHorizontal: 20,
        ...globalStyles.flexRowBtw,
        paddingBottom: 15,
        borderBottomWidth: 0.5,
        borderColor: theme.colors.grey5,
      }}
    >
      <Pressable
        style={{
          borderColor: theme.colors.grey3,
          ...styles.iconContainer,
        }}
      >
        <Feather name="arrow-left" size={20} color={theme.colors.grey3} />
      </Pressable>
      <LabelText
        title="Profile"
        style={{ ...globalStyles.font16Semibold, fontSize: 18 }}
      />
      <Pressable
        style={{
          borderColor: theme.colors.grey3,
          ...styles.iconContainer,
        }}
      >
        <Feather name="settings" size={18} color={theme.colors.grey3} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    height: 45,
    width: 45,
    borderRadius: 50,
    borderWidth: 0.5,

    ...globalStyles.allCenter,
  },
});
