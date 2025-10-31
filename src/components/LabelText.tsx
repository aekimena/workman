import { StyleSheet, Text, TextStyle, View } from "react-native";
import React from "react";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../constants/styles";

export const LabelText = ({
  title,
  style,
  numberOfLines,
}: {
  title: string;
  style?: TextStyle;
  numberOfLines?: number;
}) => {
  const { theme } = useTheme();
  return (
    <Text
      numberOfLines={numberOfLines || undefined}
      style={{
        color: theme.colors.black,
        ...globalStyles.font14Medium,
        ...style,
      }}
    >
      {title}
    </Text>
  );
};

const styles = StyleSheet.create({});
