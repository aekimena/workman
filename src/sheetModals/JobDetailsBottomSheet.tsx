import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  BackHandler,
  Platform,
  Pressable,
  Image,
  StyleSheet,
} from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import { useJobSheet } from "../contexts/JobDetailsBottomSheetContext";
import { SheetLayout } from "../components/layout/SheetLayout";
import { Vspacer } from "../components/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/LabelText";
import { jobs } from "../constants/data";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Button, useTheme } from "@rneui/themed";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CustomBackdrop = (props) => {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      // pressBehavior={'none'}
    />
  );
};

export const JobDetailsBottomSheet = () => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { jobId, closeJobSheet } = useJobSheet();
  const [job, setJob] = useState<any>(); // dummy job for now
  const [loading, setLoading] = useState(false);
  const sheetRef = useRef<BottomSheetModal>(null);
  const navigation = useNavigation();

  const selectedJob = jobs[0];

  const snapPoints = useMemo(() => ["90%"], []);

  // Handle fetching job details
  useEffect(() => {
    if (jobId) {
      sheetRef.current?.present();

      // fetch job details here
    } else {
      sheetRef.current?.close();
      setJob(null);
    }
  }, [jobId]);

  // 🔙 Handle Android hardware back button
  useEffect(() => {
    const handleBackPress = () => {
      if (jobId) {
        closeJobSheet();
        return true; // prevent default navigation
      }
      return false;
    };

    const backSub = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );
    return () => backSub.remove();
  }, [jobId, closeJobSheet]);

  // 🧭 Handle navigation "goBack" (for iOS swipe or header back)
  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (jobId) {
        e.preventDefault(); // block navigation
        closeJobSheet(); // close sheet instead
      }
    });
    return unsubscribe;
  }, [navigation, jobId, closeJobSheet]);

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      // onClose={closeJobSheet}
      enableDynamicSizing={false}
      backdropComponent={CustomBackdrop}
      onChange={(index) => {
        if (index < 0) {
          closeJobSheet();
        }
      }}
    >
      <View style={{ flex: 1 }}>
        <BottomSheetScrollView>
          <Vspacer size={10} />
          <View
            style={{
              paddingHorizontal: 20,
              ...globalStyles.flexRow,
              gap: 15,
              alignItems: "flex-start",
            }}
          >
            <View style={{ flex: 1, gap: 6 }}>
              <LabelText
                title={selectedJob.title}
                style={{ ...globalStyles.font20Semibold, fontSize: 22 }}
              />

              <LabelText
                title={"₦" + selectedJob.payAmount.toLocaleString()}
                style={{ ...globalStyles.font16Medium }}
              />

              <LabelText
                title={[
                  selectedJob.location.address,
                  selectedJob.location.city,
                  selectedJob.location.state,
                ].join(", ")}
                style={{ color: theme.colors.grey3 }}
              />
              <Vspacer size={2} />
              <View
                style={{
                  borderColor: theme.colors.grey3,
                  ...style.categoryBox,
                }}
              >
                <LabelText
                  title={selectedJob.category}
                  style={{ color: theme.colors.grey2 }}
                />
              </View>
            </View>
            <Pressable onPress={() => closeJobSheet()}>
              <Ionicons name="close" size={30} color={theme.colors.grey3} />
            </Pressable>
          </View>
          <Vspacer />
          <View style={{ paddingHorizontal: 20 }}>
            <LabelText
              title="Job description"
              style={{ ...globalStyles.font16Semibold }}
            />
            <Vspacer size={3} />
            <LabelText
              title={selectedJob.description}
              style={{ color: theme.colors.grey3, lineHeight: 20 }}
            />
          </View>
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20 }}>
            <LabelText
              title="Job poster"
              style={{ ...globalStyles.font16Semibold }}
            />
            <Vspacer size={10} />
            <View style={{ ...globalStyles.flexRow, gap: 10 }}>
              <Image
                source={{ uri: selectedJob.poster.photoUrl }}
                style={{ height: 50, width: 50, borderRadius: 50 }}
              />
              <View>
                <LabelText
                  title={selectedJob.poster.name}
                  style={{ ...globalStyles.font16Medium }}
                />
              </View>
            </View>
          </View>
        </BottomSheetScrollView>
        <View
          style={{
            position: "absolute",
            bottom: insets.bottom + 20,
            alignItems: "center",
            width: "100%",
          }}
        >
          <Button
            title={"Apply Now"}
            radius={50}
            raised
            buttonStyle={{ paddingHorizontal: 30, height: 50 }}
          />
        </View>
      </View>
    </BottomSheetModal>
  );
};

const style = StyleSheet.create({
  categoryBox: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 0.5,

    alignSelf: "flex-start",
  },
});
