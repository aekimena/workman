// components/MenuItem.tsx
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { LabelText } from "../LabelText";
import { Vspacer } from "../Vspacer";
import Feather from "@expo/vector-icons/Feather";
import { globalStyles } from "../../constants/styles";
import { useTheme } from "@rneui/themed";

export function MenuItem({
  title,
  subtitle,
  rightValue,
  badgeValue,
  onPress,
}: // theme,
// styles,
// globalStyles,
{
  title: string;
  subtitle: string;
  rightValue?: string | number;
  badgeValue?: string | number;
  onPress?: () => void;
  // theme: any;
  // styles: any;
  // globalStyles: any;
}) {
  const { theme } = useTheme();
  return (
    <Pressable style={styles.box} onPress={onPress}>
      <View style={{ flex: 1 }}>
        <View style={{ ...globalStyles.flexRow, gap: 10 }}>
          <LabelText
            title={title}
            style={{ ...globalStyles.font18SemiBold, fontSize: 20 }}
          />

          {/* Badge or right value */}
          {badgeValue ? (
            <View
              style={{
                backgroundColor: theme.colors.negative5,
                ...styles.boxBadge,
              }}
            >
              <LabelText title={String(badgeValue)} style={{ color: "#fff" }} />
            </View>
          ) : rightValue ? (
            <LabelText
              title={rightValue}
              style={{
                ...globalStyles.font16Semibold,
                color: theme.colors.grey2,
                fontStyle: "italic",
              }}
            />
          ) : null}
        </View>

        <Vspacer size={3} />
        <LabelText style={{ color: theme.colors.grey3 }} title={subtitle} />
      </View>

      <Feather name="chevron-right" size={24} color={theme.colors.grey3} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    ...globalStyles.flexRow,
    gap: 15,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 20,
  },
  boxBadge: {
    height: 20,
    width: 20,
    borderRadius: 20,

    ...globalStyles.allCenter,
  },
});
