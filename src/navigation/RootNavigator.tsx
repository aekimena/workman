import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../storeServices/user/actions";
import { selectUser } from "../storeServices/user/userReducer";
import AuthNavigator from "./AuthNavigator";
import * as SecureStore from "expo-secure-store";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../constants/styles";
import { setToken } from "../storeServices/auth/actions";
import { selectToken } from "../storeServices/auth/authReducer";
import MainNavigator from "./MainNavigator";
import { USER_TOKEN } from "../constants/constants";
import { JobDetailsProvider } from "../contexts/JobDetailsBottomSheetContext";
import { JobDetailsBottomSheet } from "../sheetModals/JobDetailsBottomSheet";

const RootNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();
  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const dispatch = useDispatch();

  async function getToken() {
    let result = await SecureStore.getItemAsync(USER_TOKEN);
    if (result) {
      dispatch(setToken(result));
      setIsLoading(false);
    } else {
      dispatch(setToken(null));
      dispatch(setUser(null));
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getToken();
  }, []);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.grey6,
          ...globalStyles.allCenter,
        }}
      >
        <ActivityIndicator size={50} color={theme.colors.primary} />
      </View>
    );
  }

  if (!token || !user) return <AuthNavigator />;

  if (token && user)
    return (
      <JobDetailsProvider>
        <MainNavigator />
        <JobDetailsBottomSheet />
      </JobDetailsProvider>
    );
};

export default RootNavigator;

const styles = StyleSheet.create({});
