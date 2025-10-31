import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { useTheme } from "@rneui/themed";
import { Vspacer } from "../../components/Vspacer";
import { LabelText } from "../../components/LabelText";
import { globalStyles } from "../../constants/styles";
import { Button } from "@rneui/themed";
import { CustomInput } from "../../components/CustomInput";
import Entypo from "@expo/vector-icons/Entypo";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthParmList } from "../../types/auth.types";
import {
  EMAIL_REGEX,
  NAME_REGEX,
  PASSWORD_REGEX,
  PLACEHOLDER_TOKEN,
  USER_TOKEN,
} from "../../constants/constants";
import { showToast } from "../../functions";
import * as SecureStore from "expo-secure-store";
import { useDispatch } from "react-redux";
import { setToken } from "../../storeServices/auth/actions";
import { setUser } from "../../storeServices/user/actions";
import { userData } from "../../constants/data";

const SignUpScreen = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<AuthParmList, "signUP">;
}) => {
  const { theme } = useTheme();
  const [isChecked, setChecked] = React.useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const signUp = async () => {
    if (!NAME_REGEX.test(name)) {
      showToast(
        "Only letters (all languages), spaces, hyphens and apostrophes; length 2–50 is alowed"
      );
      return;
    }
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

    dispatch(setUser({ ...userData, email, name }));
  };
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.grey6 }}>
      <Vspacer size={50} />
      <View style={{ paddingHorizontal: 20 }}>
        <LabelText
          title="Create Account"
          style={{
            textAlign: "center",
            ...globalStyles.font20Bold,
            fontSize: 28,
          }}
        />
        <Vspacer size={5} />
        <LabelText
          title="Create a new account to get started and enjoy seemless access to our features"
          style={{ textAlign: "center", color: theme.colors.grey2 }}
        />
      </View>
      <Vspacer size={20} />
      <View style={{ paddingHorizontal: 20 }}>
        <CustomInput
          placeholder="Name"
          leftIcon={<Entypo name="user" size={16} color={theme.colors.grey3} />}
          onChangeText={setName}
        />
        <Vspacer size={10} />
        <CustomInput
          placeholder="Email address"
          leftIcon={<Entypo name="mail" size={18} color={theme.colors.grey3} />}
          onChangeText={setEmail}
        />

        <Vspacer size={10} />
        <CustomInput
          placeholder="Password"
          leftIcon={<Entypo name="lock" size={18} color={theme.colors.grey3} />}
          onChangeText={setPassword}
        />

        <Vspacer size={20} />
        <Button
          title={"Create Account"}
          buttonStyle={{
            backgroundColor: theme.colors.primary,

            shadowColor: theme.colors.grey1,
            ...styles.button,
          }}
          containerStyle={{
            width: "100%",
          }}
          disabled={!name || !email || !password}
          onPress={signUp}
        />
        <Vspacer size={10} />
        <View
          style={{ ...globalStyles.flexRow, gap: 5, justifyContent: "center" }}
        >
          <LabelText
            title="Already have an account?"
            style={{ textAlign: "center", color: theme.colors.grey2 }}
          />
          <Pressable onPress={() => navigation.navigate("login")}>
            <LabelText
              title="Login"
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

export default SignUpScreen;

const styles = StyleSheet.create({
  button: {
    borderRadius: 50,
    height: 50,

    elevation: 3,
  },
});
