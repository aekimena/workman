import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { LeftCenterHeader } from "../../components/LeftCenterHeader";
import { Vspacer } from "../../components/Vspacer";
import { LabelText } from "../../components/LabelText";
import { globalStyles } from "../../constants/styles";
import { Button, useTheme } from "@rneui/themed";
import { transactions, WAL_BAL } from "../../constants/data";
import Feather from "@expo/vector-icons/Feather";
import { formatDate } from "../../utils/helpers";
import { TransactionsItem } from "../../components/profile/TransactionsItem";

const WalletScreen = () => {
  const { theme } = useTheme();
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <LeftCenterHeader title="Wallet" />
        <ScrollView>
          <Vspacer />
          <View style={{ alignItems: "center" }}>
            <LabelText
              title="Available balance"
              style={{
                ...globalStyles.font14Medium,
                color: theme.colors.grey3,
                fontSize: 12.5,
              }}
            />
            <Vspacer size={5} />
            <LabelText
              title={
                "₦ " +
                WAL_BAL.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })
              }
              style={{ ...globalStyles.font20Semibold, fontSize: 28 }}
            />
          </View>
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20 }}>
            <Button
              title={"Withdraw"}
              radius={50}
              raised
              buttonStyle={{ height: 50 }}
            />
            <Vspacer />
            <View style={{ ...globalStyles.flexRowBtw }}>
              <LabelText
                title="Transactions"
                style={{ ...globalStyles.font16Semibold }}
              />
              <Pressable style={{ ...globalStyles.flexRow, gap: 2 }}>
                <LabelText
                  title="See All"
                  style={{ color: theme.colors.grey3 }}
                />
                <Feather
                  name="chevron-right"
                  size={18}
                  color={theme.colors.grey3}
                />
              </Pressable>
            </View>

            <Vspacer size={10} />
            <View style={{ gap: 15 }}>
              {transactions.slice(0, 5).map((item, index) => (
                <TransactionsItem item={item} key={index} />
              ))}
            </View>
          </View>
          <Vspacer size={50} />
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({});
