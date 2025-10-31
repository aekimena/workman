import { NavigatorScreenParams } from "@react-navigation/native";
import { screenNames } from "../navigation/screenNames";

type RootStackParamList = {
  [screenNames.screens]: NavigatorScreenParams<ProfileParamList>;
  // other root screens if any
  [screenNames.auth]?: undefined;
};

type ProfileParamList = {
  [screenNames.applications]: undefined;
  [screenNames.profile]: undefined;
  [screenNames.sentApplications]: undefined;
  [screenNames.receivedApplications]: undefined;
  [screenNames.wallet]: undefined;
};

export { ProfileParamList };
