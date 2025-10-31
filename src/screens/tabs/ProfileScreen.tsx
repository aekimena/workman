import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { Vspacer } from "../../components/Vspacer";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { useSelector } from "react-redux";
import { selectUser } from "../../storeServices/user/userReducer";
import { LabelText } from "../../components/LabelText";
import { globalStyles } from "../../constants/styles";
import { Button, useTheme } from "@rneui/themed";
import Feather from "@expo/vector-icons/Feather";
import { WAL_BAL } from "../../constants/data";
import { MenuItem } from "../../components/profile/MenuItem";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ProfileParamList } from "../../types/profile.types";
import { screenNames } from "../../navigation/screenNames";
import { RootStackParamList } from "../../types/navigation.types";

const ProfileScreen = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}) => {
  const user = useSelector(selectUser);
  const { theme } = useTheme();
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <Vspacer size={5} />
        {/* header */}
        <ProfileHeader />
        <ScrollView>
          <Vspacer size={10} />
          <View style={{ alignItems: "center" }}>
            <Image
              source={{ uri: user?.avatar }}
              style={{ height: 170, width: 170, borderRadius: 150 }}
            />
            <Vspacer size={5} />
            <LabelText
              title={user.name}
              style={{ ...globalStyles.font18SemiBold, fontSize: 24 }}
            />
            <Vspacer size={2} />
            <LabelText
              title="Strong, fit, & ready for work!"
              style={{ textAlign: "center", color: theme.colors.grey2 }}
            />
          </View>
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20 }}>
            <Button
              title={"Contact"}
              buttonStyle={{ borderRadius: 50, height: 45, gap: 5 }}
              iconRight
              icon={<Feather name="arrow-up-right" size={20} color={"#fff"} />}
            />
          </View>
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20, gap: 15 }}>
            <MenuItem
              onPress={() =>
                navigation.navigate(screenNames.screens, {
                  screen: screenNames.applications,
                  params: undefined,
                })
              }
              title="Applications"
              subtitle="See applications you have sent out or received."
              badgeValue={2}
            />

            <MenuItem
              title="Wallet"
              subtitle="Track your income and payments on Workman"
              rightValue={"₦" + WAL_BAL.toLocaleString()}
              onPress={() =>
                navigation.navigate(screenNames.screens, {
                  screen: screenNames.wallet,
                  params: undefined,
                })
              }
            />

            <MenuItem
              title="Messages"
              subtitle="Manage all job-related messages on Workman"
              badgeValue={5}
            />

            <MenuItem
              title="Activity"
              subtitle="See your progress at a glance."
            />
          </View>
          <Vspacer size={100} />
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default ProfileScreen;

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
