import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { useTheme } from "@rneui/themed";
import { Vspacer } from "../../components/Vspacer";
import { LabelText } from "../../components/LabelText";
import { globalStyles } from "../../constants/styles";
import { Button } from "@rneui/themed";
import { CustomInput } from "../../components/CustomInput";
import Entypo from "@expo/vector-icons/Entypo";
import Fontisto from "@expo/vector-icons/Fontisto";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthParmList } from "../../types/auth.types";
import {
  EMAIL_REGEX,
  PASSWORD_REGEX,
  PLACEHOLDER_TOKEN,
  USER_TOKEN,
} from "../../constants/constants";
import { showToast } from "../../functions";
import { useDispatch } from "react-redux";
import * as SecureStore from "expo-secure-store";
import { setToken } from "../../storeServices/auth/actions";
import { setUser } from "../../storeServices/user/actions";
import { userData } from "../../constants/data";

const LoginScreen = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<AuthParmList, "login">;
}) => {
  const { theme } = useTheme();
  const [isChecked, setChecked] = React.useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const login = async () => {
    if (!EMAIL_REGEX.test(email)) {
      showToast("Please enter a valid email address");
      return;
    }
    if (!PASSWORD_REGEX.test(password)) {
      showToast(
        "Password require at least one lowercase, one uppercase, one digit, one special char, minimum 8 characters"
      );
      return;
    }

    // make api call here

    const token = PLACEHOLDER_TOKEN;

    // save token

    await SecureStore.setItemAsync(USER_TOKEN, token);

    dispatch(setToken(token));

    // use token to get user details

    dispatch(setUser({ ...userData, email }));
  };
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.grey6 }}>
      <Vspacer size={50} />
      <View style={{ paddingHorizontal: 20 }}>
        <LabelText
          title="Login"
          style={{
            textAlign: "center",
            ...globalStyles.font20Bold,
            fontSize: 28,
          }}
        />
        <Vspacer size={5} />
        <LabelText
          title="Enter your email and password to securely access your account and manage your services"
          style={{ textAlign: "center", color: theme.colors.grey2 }}
        />
      </View>
      <Vspacer size={20} />
      <View style={{ paddingHorizontal: 20 }}>
        <CustomInput
          placeholder="Email address"
          onChangeText={setEmail}
          leftIcon={<Entypo name="mail" size={18} color={theme.colors.grey3} />}
        />

        <Vspacer size={10} />
        <CustomInput
          placeholder="Password"
          onChangeText={setPassword}
          leftIcon={<Entypo name="lock" size={18} color={theme.colors.grey3} />}
        />
        <Vspacer size={8} />
        <View style={{ ...globalStyles.flexRowBtw }}>
          <Pressable
            style={{ ...globalStyles.flexRow, gap: 5 }}
            onPress={() => setChecked(!isChecked)}
          >
            <Fontisto
              name={isChecked ? "checkbox-active" : "checkbox-passive"}
              size={10}
              color={theme.colors.grey2}
            />
            <LabelText title="Remember me" style={{ fontSize: 12 }} />
          </Pressable>
          <Pressable>
            <LabelText title="Forgot Password?" style={{ fontSize: 12 }} />
          </Pressable>
        </View>
        <Vspacer size={20} />
        <Button
          title={"Login"}
          buttonStyle={{
            backgroundColor: theme.colors.primary,

            shadowColor: theme.colors.grey1,
            ...styles.button,
          }}
          containerStyle={{
            width: "100%",
          }}
          disabled={!email || !password}
          onPress={login}
        />
        <Vspacer size={10} />
        <View
          style={{ ...globalStyles.flexRow, gap: 5, justifyContent: "center" }}
        >
          <LabelText
            title="Don't have an account?"
            style={{ textAlign: "center", color: theme.colors.grey2 }}
          />
          <Pressable onPress={() => navigation.navigate("signUP")}>
            <LabelText
              title="Sign Up here"
              style={{
                ...globalStyles.font14Semibold,
                color: theme.colors.primary,
              }}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  button: {
    borderRadius: 50,
    height: 50,

    elevation: 3,
  },
});
