import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { Vspacer } from "../../components/Vspacer";
import { LeftIconHeader } from "../../components/LeftIconHeader";
import { MenuItem } from "../../components/profile/MenuItem";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ProfileParamList } from "../../types/profile.types";

const Applications = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<ProfileParamList>;
}) => {
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <LeftIconHeader title="Applications" />
        <Vspacer />
        <View style={{ paddingHorizontal: 20, gap: 15 }}>
          <MenuItem
            title="Sent"
            badgeValue={5}
            subtitle="See applications you have sent out."
            onPress={() => navigation.navigate("sentApplications")}
          />
          <MenuItem
            title="Received"
            badgeValue={1}
            subtitle="See applications you have received."
            onPress={() => navigation.navigate("receivedApplications")}
          />
        </View>
      </View>
    </ScreenLayout>
  );
};

export default Applications;

const styles = StyleSheet.create({});
