import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { forwardRef } from "react";
import { SheetLayout } from "../components/layout/SheetLayout";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { jobCategories } from "../constants/data";
import { LabelText } from "../components/LabelText";
import { globalStyles } from "../constants/styles";
import { Image } from "react-native";
import { useTheme } from "@rneui/themed";

export const ApplicantsSheet = forwardRef(
  (
    {
      onPressItem,
      applicants,
    }: { onPressItem: (v: any) => void; applicants: Array<any> },
    ref
  ) => {
    const { theme } = useTheme();
    return (
      <SheetLayout snapPoints={["50%", "80%"]} ref={ref}>
        <BottomSheetFlatList
          data={applicants}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={{
                padding: 20,
                paddingVertical: 15,
                ...globalStyles.flexRow,
                gap: 10,
              }}
              onPress={() => onPressItem(item)}
            >
              <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
                <Image
                  source={{ uri: item.image }}
                  style={{ height: 50, width: 50, borderRadius: 50 }}
                />
                <View>
                  <LabelText
                    title={item.name}
                    style={{ ...globalStyles.font16Semibold }}
                  />
                </View>
              </View>
              <Pressable
                style={{
                  paddingHorizontal: 20,
                  paddingVertical: 8,
                  borderRadius: 50,
                  backgroundColor: theme.colors.grey6,
                }}
              >
                <LabelText
                  title="Accept"
                  style={{ ...globalStyles.font14Semibold }}
                />
              </Pressable>
            </Pressable>
          )}
        />
      </SheetLayout>
    );
  }
);

const styles = StyleSheet.create({});
