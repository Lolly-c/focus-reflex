import { useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import BottomSheet from '@gorhom/bottom-sheet';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, Icon, ShadowPressable, AccordionCard, GlassModal } from '@/ui';
import { ScreenHeader, StatisticModal, ReactionChart, HighRateModal } from '@/components';

export const HomeScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const bottomSheetHighRateRef = useRef<BottomSheet>(null);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isOpenHighRateModal, setIsOpenHighRateModal] = useState(false);
  const [isOpenChart, setOpenChart] = useState(false);

  const toggleBottomSheet = () => {
    setIsOpenModal(true);

    if (bottomSheetRef.current?.expand) {
      bottomSheetRef.current?.snapToIndex(0);
      if (bottomSheetHighRateRef.current?.close) {
        bottomSheetHighRateRef.current.close();
      }
    }
    if (bottomSheetRef.current?.close) {
      bottomSheetRef.current.close();
    }
  };

  const toggleBottomHighRateSheet = () => {
    setIsOpenHighRateModal(true);

    if (bottomSheetHighRateRef.current?.expand) {
      bottomSheetHighRateRef.current?.snapToIndex(0);
      if (bottomSheetRef.current?.close) {
        bottomSheetRef.current.close();
      }
    }
    if (bottomSheetHighRateRef.current?.close) {
      bottomSheetHighRateRef.current.close();
    }
  };

  return (
    <>
      <GradientScreenWrapper theme={theme}>
        <ScreenHeader
          title="Focus Reaction"
          theme={theme}
          onLeftPress={() => router.push('/profile')}
          leftIconName="User"
          showRightButton
          rightIconName="Setting"
          onRightPress={() => router.push('/settings')}
          className="mb-10 "
        />
        <View className="px-4">
          <AccordionCard
            theme={theme}
            open={isOpenChart}
            setOpen={setOpenChart}
            title="Your reaction:"
            subTitle="1.93s"
            heightCollapse={200}
          >
            <View className="pt-6">
              <ReactionChart data={[0, 2, 6, 4, 5]} theme={theme} />
            </View>
          </AccordionCard>
        </View>

        <View className="flex-row flex-wrap px-4 pt-2">
          <View className="w-1/2 p-2">
            <ShadowPressable className="!h-64" onPress={toggleBottomSheet}>
              <View className="h-full items-center justify-between gap-4">
                <View className="items-center gap-4">
                  <Icon name="Flash" size={48} color={'#2FB8FF'} />
                  <View>
                    <Text className="text-center text-xl font-semibold dark:text-white">
                      Rapid Fire
                    </Text>
                    <Text className="text-center text-xl font-semibold dark:text-white">
                      High Score:
                    </Text>
                  </View>
                </View>
                <Text className="text-center text-3xl font-extrabold text-primary-500">25</Text>
              </View>
            </ShadowPressable>
          </View>

          <View className="w-1/2 p-2">
            <ShadowPressable className="!h-64" onPress={toggleBottomHighRateSheet}>
              <View className="h-full items-center justify-between gap-4">
                <View className="items-center gap-4">
                  <Icon name="Cube" size={48} color={'#2FB8FF'} />
                  <View>
                    <Text className="text-center text-xl font-semibold dark:text-white">
                      Spot the Difference
                    </Text>
                    <Text className="text-center text-xl font-semibold dark:text-white">
                      High Score:
                    </Text>
                  </View>
                </View>
                <Text className="text-center text-3xl font-extrabold text-primary-500">45</Text>
              </View>
            </ShadowPressable>
          </View>
        </View>

        <View className="flex-row flex-wrap px-4 pt-2">
          <View className="w-full pb-4 pt-2">
            <Text className="text-center text-3xl font-extrabold text-dark-gray-500 dark:text-white">
              Games
            </Text>
          </View>
          <View className="w-1/2 p-2">
            <ShadowPressable className="!h-48 !w-full" onPress={() => router.push('/reaction')}>
              <View className="w-full flex-row items-center justify-between gap-1 pb-3">
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-dark-text-disabled" />
              </View>

              <View className="w-full flex-row items-center justify-between gap-1">
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-interactive-danger-light" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-interactive-danger-light" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-interactive-danger-light" />
                <View className="h-9 w-9 items-center gap-4 rounded-full bg-interactive-danger-light" />
              </View>
            </ShadowPressable>
            <View className="w-full flex-row items-center justify-center gap-1 pb-3">
              <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
                Reaction Test
              </Text>
            </View>
          </View>
          <View className="w-1/2 p-2">
            <ShadowPressable className="!h-48" onPress={() => router.push('/rapid-fire')}>
              <View className="w-full flex-row items-center justify-between gap-1 pb-3">
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
              </View>
              <View className="w-full flex-row items-center justify-between gap-1 pb-3">
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-primary-500" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
              </View>
              <View className="w-full flex-row items-center justify-between gap-1 pb-3">
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-11 w-11 items-center gap-4 rounded-full bg-dark-text-disabled" />
              </View>
            </ShadowPressable>
            <View className="w-full flex-row items-center justify-center gap-1 pb-3">
              <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
                Rapid Fire
              </Text>
            </View>
          </View>

          <View className="w-1/2 p-2">
            <ShadowPressable
              className="!h-48 justify-between gap-4"
              onPress={() => router.push('/precision-drop')}
            >
              <View className="items-center gap-4">
                <View className="h-6 w-6 items-center gap-4 rounded-full bg-warning-400" />
                <View className="h-6 w-6 items-center gap-4 rounded-full bg-warning-400" />
              </View>
              <View className="w-full flex-row justify-between gap-4 px-2 pt-4">
                <View className="h-10 w-16 items-center gap-4 rounded-full bg-dark-text-disabled" />
                <View className="h-10 w-16 items-center gap-4 rounded-full bg-dark-text-disabled" />
              </View>
            </ShadowPressable>
            <View className="w-full flex-row items-center justify-center gap-1 pb-3">
              <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
                Precision Drop
              </Text>
            </View>
          </View>

          <View className="w-1/2 p-2">
            <ShadowPressable className="!h-48" onPress={() => router.push('/spot-difference')}>
              <Icon name="SpotGame" size={104} />
            </ShadowPressable>
            <View className="w-full flex-row items-center justify-center gap-1 pb-3">
              <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
                Spot the Difference
              </Text>
            </View>
          </View>
        </View>
        <View className="w-full pb-4 pt-10">
          <Text className="text-center text-3xl font-extrabold text-dark-gray-500 dark:text-white">
            Daily Challenges
          </Text>
        </View>
      </GradientScreenWrapper>

      <GlassModal
        ref={bottomSheetHighRateRef}
        snapPoints={['20%', '50%']}
        openIndex={1}
        isOpen={isOpenHighRateModal}
        onClose={() => setIsOpenHighRateModal(false)}
      >
        <HighRateModal highScore={25} average={150} />
      </GlassModal>

      <GlassModal
        ref={bottomSheetRef}
        snapPoints={['40%', '70%']}
        openIndex={1}
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      >
        <StatisticModal
          normalHighScore={25}
          normalAverage={150}
          hardHighScore={45}
          hardAverage={150}
        />
      </GlassModal>
    </>
  );
};
