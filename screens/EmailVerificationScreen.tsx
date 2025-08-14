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
import {
  useForgotPassword,
  useResendVerificationCode,
  useVerifyEmail,
  useVerifyResetEmail,
} from '@/hooks/useAuthActions';

const verificationSchema = z.object({
  code: z.string().min(6, 'Code must be 6 digits').max(6, 'Code must be 4 digits'),
});

export const EmailVerificationScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { mutate: verifyEmail, isPending: isLoadingVerify } = useVerifyEmail();
  const { mutate: resendVerificationCode, isPending: isLoadingResend } =
    useResendVerificationCode();

  const { mutate: verifyResetEmailCode, isPending: isLoadingReset } = useVerifyResetEmail();
  const { mutate: forgotPassword, isPending: isLoadingResetPassword } = useForgotPassword();

  const { email, isResetPassword } = useLocalSearchParams<{
    email?: string;
    isResetPassword?: string;
  }>();

  const [timer, setTimer] = useState(30);

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    setError,
    reset,
  } = useForm({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: '' },
  });

  const sendVerificationEmailCode = (code: number) => {
    if (email) {
      verifyEmail(
        { email, code },
        {
          onSuccess: (data) => {
            router.push({
              pathname: '/auth/create-password',
              params: { email },
            });
          },
          onError: () => {
            setError('code', { message: 'Invalid code or code has expired' });
          },
        },
      );
    }
  };

  const sendRestPasswordCode = (code: number) => {
    if (email) {
      verifyResetEmailCode(
        { email, code },
        {
          onSuccess: (data) => {
            router.push({
              pathname: '/auth/create-password',
              params: { email, isResetPassword: 'true' },
            });
          },
          onError: (data) => {
            setError('code', { message: 'Invalid code or code has expired' });
          },
        },
      );
    }
  };

  const onSubmit = ({ code }: any) => {
    if (isResetPassword === 'true') {
      sendRestPasswordCode(code);
      return;
    }

    sendVerificationEmailCode(code);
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
    if (isResetPassword === 'true' && email) {
      forgotPassword(email, {
        onSuccess: (data) => {
          setTimer(60);
          reset();
        },
      });
    }
    if (email) {
      resendVerificationCode(email, {
        onSuccess: (data) => {
          setTimer(60);
          reset();
        },
      });
    }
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
                    cellsCount={6}
                    theme={theme}
                    cellSize={60}
                  />
                )}
              />
              <Text className="pt-1 text-end text-sm text-error-500">{errors.code?.message}</Text>
            </View>

            <View className=" flex-1 gap-5">
              <Button
                text="Continue"
                className="mt-10"
                onPress={handleSubmit(onSubmit)}
                fullWidth
                classNameText="!text-2xl"
                loading={isLoadingVerify || isLoadingReset}
                disabled={
                  isLoadingVerify || isLoadingResend || isLoadingReset || isLoadingResetPassword
                }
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
                  <TouchableOpacity
                    onPress={handleResend}
                    className="flex-row items-center gap-2"
                    disabled={
                      isLoadingResend || isLoadingVerify || isLoadingReset || isLoadingResetPassword
                    }
                  >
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
