import React, { forwardRef, useMemo, useEffect, PropsWithChildren } from 'react';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BlurView } from 'expo-blur';
import { Portal } from '@gorhom/portal';

type GlassModalProps = {
  score?: number;
  snapPoints?: string[];
  isOpen?: boolean;
  openIndex?: number;
  children?: React.ReactNode;
  onClose?: () => void;
} & PropsWithChildren;

export const GlassModal = forwardRef<BottomSheet, GlassModalProps>(
  ({ snapPoints = ['50%'], isOpen = false, openIndex = 0, children, onClose }, ref) => {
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
      <Portal>
        <BottomSheet
          onClose={onClose}
          ref={ref}
          index={-1}
          snapPoints={memoizedSnapPoints}
          enablePanDownToClose
          enableDynamicSizing
          backgroundComponent={() => (
            <BlurView
              tint="dark"
              className="absolute inset-0 overflow-hidden rounded-t-[40px]"
              intensity={70}
              experimentalBlurMethod={isOpen ? 'dimezisBlurView' : undefined}
            />
          )}
          handleIndicatorStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            width: 134,
          }}
          style={{
            zIndex: 1000,
            elevation: 1000,
          }}
        >
          <BottomSheetView className="overflow-hidden rounded-t-[40px]">{children}</BottomSheetView>
        </BottomSheet>
      </Portal>
    );
  },
);
