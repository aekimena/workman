import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../constants/styles";
import { LabelText } from "./LabelText";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Vspacer } from "./Vspacer";
import { JobOverviewProps } from "../types/jobs.types";
import Feather from "@expo/vector-icons/Feather";
import { getTimePassed } from "../utils/helpers";
import { useJobSheet } from "../contexts/JobDetailsBottomSheetContext";

export const JobOverview = ({ item }: { item: JobOverviewProps }) => {
  const { theme } = useTheme();
  const { openJobSheet } = useJobSheet();
  return (
    <Pressable style={styles.container}>
      <View style={{ ...globalStyles.flexRowBtw }}>
        <View style={{ ...globalStyles.flexRow, gap: 10, flex: 1 }}>
          <Image
            source={{ uri: item.poster.photoUrl }}
            style={{ height: 35, width: 35, borderRadius: 35 }}
          />

          <LabelText
            title={item.poster.name}
            style={{ ...globalStyles.font14Semibold }}
          />
        </View>
        <Pressable>
          <Ionicons
            name="bookmark-outline"
            size={20}
            color={theme.colors.grey2}
          />
        </Pressable>
      </View>
      <Vspacer size={5} />
      <LabelText
        title={item.title}
        style={{ ...globalStyles.font20Medium, fontSize: 24 }}
      />
      <Vspacer size={5} />
      <LabelText
        title={item.currency + " " + item.payAmount}
        style={{ ...globalStyles.font14Semibold }}
      />
      <Vspacer size={5} />
      <View style={{ ...globalStyles.flexRow, gap: 15 }}>
        <View style={{ flex: 1 }}>
          <LabelText
            title={[item.location.city, item.location.state].join(", ")}
            style={{ color: theme.colors.grey3 }}
          />
        </View>
        <LabelText
          title={getTimePassed(item.createdAt)}
          style={{ color: theme.colors.grey3 }}
        />
      </View>
      <View
        style={{
          marginVertical: 20,
          height: 0.5,
          backgroundColor: theme.colors.grey4,
        }}
      />
      <View style={{ ...globalStyles.flexRow, gap: 10 }}>
        <View
          style={{
            backgroundColor: theme.colors.grey6,
            ...styles.openClosedBtn,
          }}
        >
          <LabelText
            title={item.status == "open" ? "Open" : "Closed"}
            style={{ color: theme.colors.grey3 }}
          />
        </View>
        {item.status == "open" && (
          <Pressable
            onPress={() => openJobSheet(item.id)}
            disabled={item.status !== "open"}
            style={{
              backgroundColor:
                item.status !== "open"
                  ? theme.colors.disabled
                  : theme.colors.primary,
              ...styles.detailsBtn,
            }}
          >
            <LabelText title="Details" style={{ color: "#fff" }} />
            <Feather name="arrow-up-right" size={20} color={"#fff"} />
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: "#fff",
    padding: 15,
  },
  openClosedBtn: {
    paddingHorizontal: 30,
    flex: 1,
    //   paddingVertical: 8,
    height: 45,
    borderRadius: 50,
    ...globalStyles.allCenter,
  },
  detailsBtn: {
    ...globalStyles.flexRowCenter,
    gap: 5,
    flex: 2,
    height: 45,
    borderRadius: 50,

    paddingHorizontal: 15,
  },
});
