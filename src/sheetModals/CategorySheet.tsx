import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { forwardRef } from "react";
import { SheetLayout } from "../components/layout/SheetLayout";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { jobCategories } from "../constants/data";
import { LabelText } from "../components/LabelText";
import { globalStyles } from "../constants/styles";

export const CategorySheet = forwardRef(
  ({ onPressItem }: { onPressItem: (v: any) => void }, ref) => {
    return (
      <SheetLayout snapPoints={["50%", "70%"]} ref={ref}>
        <BottomSheetFlatList
          data={jobCategories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={{ padding: 20, paddingVertical: 15 }}
              onPress={() => onPressItem(item)}
            >
              <LabelText
                title={item.name}
                style={{ ...globalStyles.font16Medium }}
              />
            </Pressable>
          )}
        />
      </SheetLayout>
    );
  }
);

const styles = StyleSheet.create({});
