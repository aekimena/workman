import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { globalStyles } from "../../constants/styles";
import { LabelText } from "../LabelText";
import { Vspacer } from "../Vspacer";
import { useSelector } from "react-redux";
import { useTheme } from "@rneui/themed";
import { selectUser } from "../../storeServices/user/userReducer";
import { getFirstName } from "../../utils/helpers";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { screenNames } from "../../navigation/screenNames";

export const Header = () => {
  const user = useSelector(selectUser);
  const { theme } = useTheme();
  const navigation = useNavigation();
  return (
    <View style={{ ...globalStyles.flexRow, paddingHorizontal: 20 }}>
      <View style={{ flex: 1, ...globalStyles.flexRow, gap: 15 }}>
        <Pressable>
          <Image
            source={{ uri: user.avatar }}
            style={{ height: 50, width: 50, borderRadius: 50 }}
          />
        </Pressable>
        <View>
          <LabelText
            title={"Hello, " + getFirstName(user?.name) + " 👋"}
            style={{ ...globalStyles.font18SemiBold }}
          />
          <Vspacer size={1} />
          <LabelText
            title="Welcome back!"
            style={{
              ...globalStyles.font12Medium,
              fontSize: 12.5,
              color: theme.colors.grey2,
            }}
          />
        </View>
      </View>
      <View style={{ ...globalStyles.flexRow, gap: 5 }}>
        <Pressable
          onPress={() =>
            navigation.navigate(screenNames.screens, {
              screen: screenNames.postJob,
              params: undefined,
            })
          }
          style={{
            borderColor: theme.colors.grey3,
            ...styles.notificationContainer,
          }}
        >
          <Ionicons name="add" size={20} color={theme.colors.grey3} />
        </Pressable>
        <Pressable
          style={{
            borderColor: theme.colors.grey3,
            ...styles.notificationContainer,
          }}
        >
          <Ionicons
            name="notifications-outline"
            size={18}
            color={theme.colors.grey3}
          />
          <View style={styles.badge} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  notificationContainer: {
    height: 40,
    width: 40,
    borderRadius: 50,
    borderWidth: 0.5,

    ...globalStyles.allCenter,
  },
  badge: {
    height: 12,
    width: 12,
    borderRadius: 10,
    backgroundColor: "#FF6666",
    borderWidth: 1,
    borderColor: "#fff",
    position: "absolute",
    top: -1,
    right: 0,
  },
});
