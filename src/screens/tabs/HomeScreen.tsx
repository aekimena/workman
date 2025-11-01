import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { Vspacer } from "../../components/Vspacer";
import { globalStyles } from "../../constants/styles";
import { useSelector } from "react-redux";
import { selectUser } from "../../storeServices/user/userReducer";
import { LabelText } from "../../components/LabelText";
import { getFirstName, timeAgo } from "../../utils/helpers";
import { useTheme } from "@rneui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Header } from "../../components/home/Header";
import Feather from "@expo/vector-icons/Feather";
import { PopularJobsHeader } from "../../components/home/PopularJobsHeader";
import Octicons from "@expo/vector-icons/Octicons";
import { jobs } from "../../constants/data";
import { JobOverview } from "../../components/JobOverview";
import DisclaimerModal from "../../modals/DisclaimerModal";

const HomeScreen = () => {
  const user = useSelector(selectUser);
  const { theme } = useTheme();
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    setModalVisible(true);
  }, []);

  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <ScrollView>
          <Vspacer size={10} />
          {/* header */}
          <Header />
          <Vspacer />
          {/* popular jobs header */}
          <PopularJobsHeader />
          {/* filter button */}
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20 }}>
            <Pressable
              style={{ ...styles.filterBtn, borderColor: theme.colors.grey3 }}
            >
              <Octicons name="sliders" size={15} color={theme.colors.grey2} />
              <LabelText
                title="Filter"
                style={{
                  ...globalStyles.font14Semibold,
                  color: theme.colors.grey2,
                }}
              />
            </Pressable>
          </View>
          <Vspacer size={10} />
          {/* job list */}
          <View style={{ paddingHorizontal: 20, gap: 15 }}>
            {jobs.slice(0, 5).map((item, index) => (
              <JobOverview item={item} key={index} />
            ))}
          </View>
          <Vspacer size={100} />
        </ScrollView>
        <DisclaimerModal
          visible={isModalVisible}
          onClose={() => setModalVisible(false)}
        />
      </View>
    </ScreenLayout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  notificationContainer: {
    height: 40,
    width: 40,
    borderRadius: 50,
    borderWidth: 0.5,

    ...globalStyles.allCenter,
  },
  filterBtn: {
    ...globalStyles.flexRowCenter,
    gap: 5,
    height: 45,
    width: "100%",
    borderRadius: 50,
    borderWidth: 0.5,
  },
});
