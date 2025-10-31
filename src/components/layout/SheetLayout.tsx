import { StyleSheet, Text, View } from "react-native";
import React, { forwardRef } from "react";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";

export const SheetLayout = forwardRef(
  (
    {
      snapPoints,
      children,
    }: { snapPoints: string[]; children: React.ReactNode },
    ref
  ) => {
    const CustomBackdrop = (props) => {
      return (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          // pressBehavior={'none'}
        />
      );
    };
    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        backdropComponent={CustomBackdrop}
        //   index={0}
      >
        {children}
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({});
