import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../../constants/styles";
import { LabelText } from "./../LabelText";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Vspacer } from "./../Vspacer";
import { JobOverviewProps } from "../../types/jobs.types";
import Feather from "@expo/vector-icons/Feather";
import { capitalizeFirstLetter, getTimePassed } from "../../utils/helpers";

export const AppliedJobsItem = ({
  item,
  isReceived = false,
  applicants,
  onpressApplicants,
}: {
  item: JobOverviewProps;
  isReceived?: boolean;
  applicants?: Array<any>;
  onpressApplicants: () => void;
}) => {
  const { theme } = useTheme();
  return (
    <Pressable
      style={{
        borderRadius: 20,
        backgroundColor: theme.colors.white,
        padding: 15,
      }}
    >
      <View style={{ ...globalStyles.flexRowBtw }}>
        <View style={{ ...globalStyles.flexRow, gap: 10, flex: 1 }}>
          <View
            style={{
              height: 35,
              width: 35,
              borderRadius: 30,
              backgroundColor: theme.colors.grey5,
            }}
          ></View>
          <LabelText
            title={item.poster.name}
            style={{ ...globalStyles.font14Semibold }}
          />
        </View>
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
          marginTop: 20,
          height: 0.5,
          backgroundColor: theme.colors.grey4,
        }}
      />
      {!isReceived && (
        <View style={{ ...globalStyles.flexRow, gap: 10, marginTop: 5 }}>
          <LabelText title="Status:" style={{ color: theme.colors.grey2 }} />
          <LabelText
            title={capitalizeFirstLetter(item.status)}
            style={{
              ...globalStyles.font14Semibold,
              color:
                item.status == "pending"
                  ? theme.colors.warning
                  : item.status == "accepted"
                  ? theme.colors.success
                  : theme.colors.error,
            }}
          />
        </View>
      )}
      {isReceived && (
        <Pressable
          style={{ ...globalStyles.flexRow, marginTop: 10 }}
          onPress={onpressApplicants}
        >
          {applicants.slice(0, 5).map((applicant, index) => (
            <View
              key={index}
              style={{ marginLeft: index == 0 ? undefined : -10 }}
            >
              <Image
                source={{ uri: applicant.image }}
                style={{ height: 30, width: 30, borderRadius: 40 }}
              />
            </View>
          ))}
          <LabelText
            title={"+ " + (applicants.length - 5) + " more"}
            style={{ marginLeft: 5, color: theme.colors.grey3 }}
          />
        </Pressable>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({});
