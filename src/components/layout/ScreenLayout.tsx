import { StatusBar, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "@rneui/themed";

export const ScreenLayout = ({
  children,
  backgroundColor,
  translucent = true,
  statusBarBackgroundColor = "transparent",
}: {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarBackgroundColor?: string;
  translucent?: boolean;
}) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: backgroundColor || theme.colors.grey6,
      }}
    >
      <StatusBar
        translucent={translucent}
        backgroundColor={statusBarBackgroundColor || "transparent"}
        barStyle="dark-content"
      />
      <View style={{ paddingTop: StatusBar?.currentHeight || 20 }} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({});
