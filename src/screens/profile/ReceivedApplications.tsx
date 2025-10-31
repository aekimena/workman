import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { LeftIconHeader } from "../../components/LeftIconHeader";
import { LabelText } from "../../components/LabelText";
import { capitalizeFirstLetter } from "../../utils/helpers";
import { useTheme } from "@rneui/themed";
import { Vspacer } from "../../components/Vspacer";
import { applicants, sentApplicationsList } from "../../constants/data";
import { AppliedJobsItem } from "../../components/profile/AppliedJobsItem";
import { ApplicantsSheet } from "../../sheetModals/ApplicantsSheet";

const ReceivedApplications = () => {
  const status = ["all", "pending", "accepted", "rejected"];
  const { theme } = useTheme();
  const [selectedStatus, setSelectedStatus] = useState("all");

  const applicantsSheetRef = React.useRef(null);

  const onSelectStatus = (item: string) => {
    // make request to backend here
    setSelectedStatus(item);
  };
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <LeftIconHeader title="Received Applications" showSeparator={false} />
        <View
          style={{
            paddingBottom: 15,
            borderBottomWidth: 0.5,
            borderColor: theme.colors.grey4,
          }}
        >
          {/* <Vspacer size={5} /> */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 15 }}
          >
            {status.map((item, index) => (
              <Pressable
                onPress={() => onSelectStatus(item)}
                key={index}
                style={{
                  backgroundColor:
                    selectedStatus == item
                      ? theme.colors.primary
                      : theme.colors.white,
                  ...styles.filterBtn,
                }}
              >
                <LabelText
                  title={capitalizeFirstLetter(item)}
                  style={{ color: selectedStatus == item ? "#fff" : "black" }}
                />
              </Pressable>
            ))}
          </ScrollView>
        </View>
        {/* list */}
        <FlatList
          data={sentApplicationsList}
          contentContainerStyle={{
            paddingHorizontal: 20,
            gap: 15,
            marginTop: 20,
            paddingBottom: 100,
          }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AppliedJobsItem
              item={item}
              isReceived
              applicants={applicants}
              onpressApplicants={() => applicantsSheetRef.current?.present()}
            />
          )}
        />
        <ApplicantsSheet
          ref={applicantsSheetRef}
          onPressItem={() => {}}
          applicants={applicants}
        />
      </View>
    </ScreenLayout>
  );
};

export default ReceivedApplications;

const styles = StyleSheet.create({
  filterBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
  },
});
