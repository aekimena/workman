import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { LeftCenterHeader } from "../../components/LeftCenterHeader";
import { Vspacer } from "../../components/Vspacer";
import { CustomInput } from "../../components/CustomInput";
import { Button, useTheme } from "@rneui/themed";
import { CustomSelector } from "../../components/CustomSelector";
import { CategorySheet } from "../../sheetModals/CategorySheet";
import { LocationSheet } from "../../sheetModals/LocationSheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PostJobScreen = () => {
  const { theme } = useTheme();
  const categorySheetRef = React.useRef<BottomSheetModal>(null);
  const locationSheetRef = React.useRef<BottomSheetModal>(null);

  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState(null);

  const insets = useSafeAreaInsets();
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <LeftCenterHeader title="New Job Offer" />
        <ScrollView>
          <Vspacer />
          <View style={{ paddingHorizontal: 20, gap: 25 }}>
            <CustomInput
              placeholder="What's the job?"
              onChangeText={() => {}}
              style={{
                borderColor: theme.colors.grey3,
                ...styles.input,
              }}
              label="Titie"
              maxLength={100}
            />
            <CustomInput
              placeholder="More info about this job"
              onChangeText={() => {}}
              style={{
                borderColor: theme.colors.grey3,
                ...styles.input,
              }}
              label="Description"
              multiLine
              maxLength={200}
            />
            <CustomInput
              placeholder="More info about this job"
              onChangeText={() => {}}
              style={{
                borderColor: theme.colors.grey3,
                ...styles.input,
              }}
              label="Pay amount (₦)"
              keyboardType="number-pad"
            />
            <CustomSelector
              label="Category"
              placeholder="Select category"
              onPress={() => categorySheetRef.current?.present()}
              value={category ? category.name : ""}
            />
            <CustomSelector
              label="Location"
              placeholder="Select location"
              onPress={() => locationSheetRef.current?.present()}
              value={
                location ? [location?.city, location?.state].join(", ") : ""
              }
            />
            <CustomInput
              placeholder="Where's this job located?"
              onChangeText={() => {}}
              style={{
                borderColor: theme.colors.grey3,
                ...styles.input,
              }}
              label="Address"
              multiLine
              maxLength={100}
            />
          </View>
          <Vspacer />
        </ScrollView>
        <View
          style={{
            paddingHorizontal: 20,
            paddingBottom: insets.bottom + 15,
            paddingTop: 15,
            borderTopWidth: 0.5,
            borderColor: theme.colors.grey4,
          }}
        >
          <Button
            radius={50}
            raised
            title={"Post"}
            buttonStyle={{ height: 50 }}
          />
        </View>
        <CategorySheet
          ref={categorySheetRef}
          onPressItem={(item) => {
            setCategory(item);
            categorySheetRef.current?.dismiss();
          }}
        />
        <LocationSheet
          ref={locationSheetRef}
          onSelectLocation={(v) => {
            setLocation(v);
            locationSheetRef.current?.dismiss();
          }}
        />
      </View>
    </ScreenLayout>
  );
};

export default PostJobScreen;

const styles = StyleSheet.create({
  input: {
    backgroundColor: "transparent",
    borderWidth: 0.5,

    borderRadius: 15,
  },
});
