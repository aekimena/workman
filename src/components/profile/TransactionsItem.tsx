import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { globalStyles } from "../../constants/styles";
import { useTheme } from "@rneui/themed";
import Feather from "@expo/vector-icons/Feather";
import { LabelText } from "../LabelText";
import { Vspacer } from "../Vspacer";
import { WalletTransactionProp } from "../../types/wallet.types";
import { formatDate } from "../../utils/helpers";

export const TransactionsItem = ({ item }: { item: WalletTransactionProp }) => {
  const { theme } = useTheme();
  return (
    <Pressable
      key={item.id}
      style={{
        borderRadius: 20,
        backgroundColor: "#fff",
        padding: 15,
        ...globalStyles.flexRow,
        gap: 10,
      }}
    >
      <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
        <View
          style={{
            height: 40,
            width: 40,
            borderRadius: 40,
            backgroundColor: theme.colors.grey6,
            ...globalStyles.allCenter,
          }}
        >
          {item.type == "earning" && (
            <Feather
              name="arrow-down-left"
              size={20}
              color={theme.colors.success}
            />
          )}
          {item.type == "payment" && (
            <Feather
              name="arrow-up-right"
              size={20}
              color={theme.colors.grey3}
            />
          )}
          {item.type == "withdrawal" && (
            <Feather name="arrow-down" size={20} color={theme.colors.error} />
          )}
        </View>
        <View style={{ flex: 1 }}>
          <LabelText
            title={item.jobTitle}
            numberOfLines={1}
            style={{ ...globalStyles.font14Semibold, fontSize: 15 }}
          />
          <Vspacer size={3} />
          <LabelText
            title={formatDate(item.date)}
            style={{
              ...globalStyles.font12Medium,
              color: theme.colors.grey3,
            }}
          />
        </View>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <LabelText
          title={
            (item.type == "earning" ? "+" : "-") +
            item.amount.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })
          }
          style={{ ...globalStyles.font14Semibold, fontSize: 15 }}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({});
