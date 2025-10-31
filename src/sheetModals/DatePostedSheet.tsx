import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { forwardRef } from "react";
import { SheetLayout } from "../components/layout/SheetLayout";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { globalStyles } from "../constants/styles";
import { useTheme } from "@rneui/themed";
import { LabelText } from "../components/LabelText";
import Feather from "@expo/vector-icons/Feather";

export const DatePostedSheet = forwardRef(
  (
    {
      onSelect,
      selected,
    }: {
      onSelect: (v: { name: string; value: string }) => void;
      selected: string;
    },
    ref
  ) => {
    const { theme } = useTheme();

    const dates = [
      {
        name: "Last 24 hours",
        value: "24hrs",
      },
      {
        name: "Last 48 hours",
        value: "48hrs",
      },
      {
        name: "Last 7 days",
        value: "7days",
      },
    ];
    return (
      <SheetLayout snapPoints={["30%"]} ref={ref}>
        <BottomSheetView
          style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}
        >
          <View style={{ ...globalStyles.flexRow, gap: 15, flexWrap: "wrap" }}>
            {dates.map((item, index) => (
              <Pressable
                onPress={() => onSelect(item)}
                key={index}
                style={{
                  borderColor: theme.colors.grey3,
                  ...styles.box,
                  ...globalStyles.flexRow,
                  gap: 5,
                }}
              >
                <LabelText title={item.name} />
                {selected == item.value && (
                  <Feather
                    name="check"
                    size={18}
                    color={theme.colors.primary}
                  />
                )}
              </Pressable>
            ))}
          </View>
        </BottomSheetView>
      </SheetLayout>
    );
  }
);

const styles = StyleSheet.create({
  box: {
    borderWidth: 0.5,
    borderRadius: 50,

    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
