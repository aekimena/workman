import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { globalStyles } from "../constants/styles";
import Feather from "@expo/vector-icons/Feather";
import { useTheme } from "@rneui/themed";
import { Vspacer } from "./Vspacer";
import { LabelText } from "./LabelText";
import { useNavigation } from "@react-navigation/native";

export const LeftCenterHeader = ({ title }: { title: string }) => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  return (
    <View
      style={{
        paddingBottom: 15,
        borderBottomWidth: 0.5,
        borderColor: theme.colors.grey4,
      }}
    >
      <Vspacer size={5} />

      <View
        style={{
          paddingHorizontal: 20,
          ...globalStyles.flexRowCenter,
          gap: 10,
        }}
      >
        <Pressable
          style={{ position: "absolute", left: 20 }}
          onPress={() => navigation.goBack()}
        >
          <Feather name="chevron-left" size={24} color="black" />
        </Pressable>
        <LabelText title={title} style={{ ...globalStyles.font18SemiBold }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});
