import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import { ScreenLayout } from "../../components/layout/ScreenLayout";
import { Vspacer } from "../../components/Vspacer";
import { useTheme } from "@rneui/themed";
import { globalStyles } from "../../constants/styles";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LabelText } from "../../components/LabelText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { jobCategories, jobs } from "../../constants/data";
import { JobOverview } from "../../components/JobOverview";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { SheetLayout } from "../../components/layout/SheetLayout";
import { CategorySheet } from "../../sheetModals/CategorySheet";
import { LocationSheet } from "../../sheetModals/LocationSheet";
import { DatePostedSheet } from "../../sheetModals/DatePostedSheet";

const FilterBtn = ({
  defaultValue,
  onPress,
  isActive,
  value,
  onClear,
}: {
  defaultValue: string;
  isActive?: boolean;
  value?: string;
  onPress: () => void;
  onClear: () => void;
}) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={() => {
        onPress();
      }}
      style={{
        ...styles.filterBtn,
        borderColor: theme.colors.grey3,
      }}
    >
      <LabelText
        title={value || defaultValue}
        style={{ color: value ? theme.colors.black : theme.colors.grey3 }}
      />
      {value ? (
        <Pressable onPress={onClear}>
          <Ionicons name="close" size={20} color={theme.colors.grey3} />
        </Pressable>
      ) : (
        <Feather name="chevron-down" size={18} color={theme.colors.grey3} />
      )}
    </Pressable>
  );
};

const SearchScreen = () => {
  const { theme } = useTheme();
  const categorySheetRef = React.useRef<BottomSheetModal>(null);
  const locationSheetRef = React.useRef<BottomSheetModal>(null);
  const dateSheetRef = React.useRef<BottomSheetModal>(null);

  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState(null);
  const [datePosted, setDatePosted] = useState(null);

  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <Vspacer size={5} />
        <View
          style={{
            paddingBottom: 15,
            borderBottomWidth: 0.5,
            borderColor: theme.colors.grey5,
          }}
        >
          <View style={{ paddingHorizontal: 20 }}>
            <View
              style={{
                borderColor: theme.colors.grey3,
                ...styles.inputContainer,
              }}
            >
              <Ionicons
                name="search-outline"
                size={20}
                color={theme.colors.grey3}
              />
              <TextInput
                style={styles.input}
                placeholder="Search jobs..."
                placeholderTextColor={theme.colors.grey3}
              />
            </View>
          </View>
          <Vspacer size={5} />
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 15 }}
            >
              <FilterBtn
                defaultValue="Category"
                onPress={() => categorySheetRef.current?.present()}
                value={category?.name}
                isActive={!!category}
                onClear={() => setCategory(null)}
              />
              <FilterBtn
                defaultValue="Location"
                onPress={() => locationSheetRef.current?.present()}
                value={location ? `${location?.city}, ${location.state}` : null}
                isActive={!!location}
                onClear={() => setLocation(null)}
              />
              <FilterBtn
                defaultValue="Date posted"
                onPress={() => dateSheetRef.current?.present()}
                value={datePosted ? datePosted.name : null}
                onClear={() => setDatePosted(null)}
              />
            </ScrollView>
          </View>
        </View>
        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <JobOverview item={item} />}
          contentContainerStyle={{
            paddingHorizontal: 20,
            gap: 15,
            marginTop: 15,
            paddingBottom: 150,
          }}
        />

        <CategorySheet
          ref={categorySheetRef}
          onPressItem={(item) => {
            setCategory(item);
            categorySheetRef.current?.dismiss();
          }}
        />
        <LocationSheet
          ref={locationSheetRef}
          onSelectLocation={(v) => {
            setLocation(v);
            locationSheetRef.current?.dismiss();
          }}
        />
        <DatePostedSheet
          ref={dateSheetRef}
          onSelect={(v) => {
            setDatePosted(v);
            dateSheetRef.current?.dismiss();
          }}
          selected={datePosted ? datePosted?.value : ""}
        />
      </View>
    </ScreenLayout>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  inputContainer: {
    height: 45,
    borderRadius: 50,
    borderWidth: 0.5,

    ...globalStyles.flexRow,
    gap: 10,
    paddingHorizontal: 10,
  },
  input: {
    height: "100%",
    flex: 1,
    backgroundColor: "transparent",
    ...globalStyles.font14Medium,
  },
  filterBtn: {
    borderRadius: 50,
    borderWidth: 0.5,

    ...globalStyles.flexRow,
    gap: 10,

    paddingVertical: 8,
    paddingHorizontal: 20,
  },
});
