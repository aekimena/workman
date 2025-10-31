import { NavigatorScreenParams } from "@react-navigation/native";
import { screenNames } from "../navigation/screenNames";

export type TabsParamList = {
  [screenNames.home]: undefined;
  [screenNames.profile]: undefined;
  [screenNames.settings]: undefined;
};

export type ScreensStackParamList = {
  [screenNames.applications]: undefined;
  //   [screenNames.profile]: undefined;
  //   [screenNames.sentApplications]: undefined;
  //   [screenNames.receivedApplications]: undefined;
  [screenNames.wallet]: undefined;
};

export type RootStackParamList = {
  [screenNames.tabs]: NavigatorScreenParams<TabsParamList>;
  [screenNames.screens]: NavigatorScreenParams<ScreensStackParamList>;
};

// type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;
