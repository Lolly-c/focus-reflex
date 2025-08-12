import React, { forwardRef, useMemo, useEffect, PropsWithChildren } from 'react';
import { View, Text } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BlurView } from 'expo-blur';

type GlassModalProps = {
  score?: number;
  snapPoints?: string[];
  isOpen?: boolean;
  openIndex?: number;
  children?: React.ReactNode;
} & PropsWithChildren;

const GlassModal = forwardRef<BottomSheet, GlassModalProps>(
  ({ snapPoints = ['50%'], isOpen = false, openIndex = 0, children }, ref) => {
    const memoizedSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    useEffect(() => {
      if (ref && 'current' in ref && ref.current) {
        if (isOpen) {
          ref.current.snapToIndex(openIndex);
        } else {
          ref.current.close();
        }
      }
    }, [isOpen, openIndex, ref]);

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={memoizedSnapPoints}
        enablePanDownToClose
        enableDynamicSizing
        backgroundComponent={() => (
          <BlurView
            intensity={70}
            tint="dark"
            className="absolute inset-0 overflow-hidden rounded-t-[40px]"
          />
        )}
        handleIndicatorStyle={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          width: 134,
        }}
      >
        <BottomSheetView className="overflow-hidden rounded-t-[40px]">{children}</BottomSheetView>
      </BottomSheet>
    );
  },
);

export default GlassModal;
