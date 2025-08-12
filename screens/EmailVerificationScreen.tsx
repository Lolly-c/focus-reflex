import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper, Icon, InputCode } from '@/ui';
import { ScreenHeader } from '@/components';

const verificationSchema = z.object({
  code: z.string().min(4, 'Code must be 4 digits').max(4, 'Code must be 4 digits'),
});

export const EmailVerificationScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { email } = useLocalSearchParams<{ email?: string }>();

  const [timer, setTimer] = useState(30);

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    setError,
  } = useForm({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: '' },
  });

  const onSubmit = (data: any) => {
    console.log('Entered code', data.code);
    router.push('/auth/create-password');
    setError('code', { message: 'Invalid code' });
  };

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleResend = () => {
    setTimer(30);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <GradientScreenWrapper theme={theme}>
          <ScreenHeader title="Check your inbox" theme={theme} className="mb-10 px-8" />
          <View className="flex h-screen w-screen justify-between gap-20 px-8">
            <View className="mt-10 flex-1">
              <Text className="mb-10 text-center text-2xl font-bold text-warning-400">
                We sent a code to {email}
              </Text>
              <Controller
                name="code"
                control={control}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <InputCode
                    value={value}
                    onChange={(val) => {
                      onChange(val);
                      if (error) clearErrors('code');
                    }}
                    cellsCount={4}
                    theme={theme}
                    error={error?.message}
                  />
                )}
              />
            </View>

            <View className=" flex-1 gap-5">
              <Button
                text="Continue"
                className="mt-10"
                onPress={handleSubmit(onSubmit)}
                fullWidth
                classNameText="!text-2xl"
              />

              <View className="mt-4 flex-row items-center justify-center">
                {timer > 0 ? (
                  <View className="flex-row items-center gap-2">
                    <Text className="text-xl font-bold text-light-gray-500 dark:text-white">
                      Resend code
                    </Text>
                    <Text className="text-xl font-bold  text-primary-500">
                      ({timer < 10 ? `00:0${timer}` : `00:${timer}`})
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity onPress={handleResend} className="flex-row items-center gap-2">
                    <Icon name="Refresh" size={24} />
                    <Text className="text-xl font-bold  text-primary-500">Resend code</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </GradientScreenWrapper>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
