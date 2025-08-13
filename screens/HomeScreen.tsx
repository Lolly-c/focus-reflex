import { useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import BottomSheet from '@gorhom/bottom-sheet';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, Icon, ShadowPressable, AccordionCard, GlassModal } from '@/ui';
import { ScreenHeader, StatisticModal, ThemeSwitch, ReactionChart } from '@/components';

export const HomeScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isOpenChart, setOpenChart] = useState(false);

  const toggleBottomSheet = () => {
    setIsOpenModal(true);

    if (bottomSheetRef.current?.expand) {
      bottomSheetRef.current?.snapToIndex(0);
    }
    if (bottomSheetRef.current?.close) {
      bottomSheetRef.current.close();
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
          className="mb-10"
        />
        <View className="px-10">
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

        <View className="flex-row flex-wrap px-10 pt-2">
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
            <ShadowPressable className="!h-64">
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
        <ThemeSwitch />
      </GradientScreenWrapper>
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
