import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as z from 'zod';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper, Icon, Input } from '@/ui';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScreenHeader } from '@/components';
import { useCreatePassword, useResetPassword } from '@/hooks/useAuthActions';
import { useAuth } from '@/context/AuthProvider';

const createPasswordSchema = z
  .object({
    password: z.string().min(8, { message: 'Password must be at least 8 characters long' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const CreatePasswordScreen = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { login } = useAuth();

  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { email, isResetPassword } = useLocalSearchParams<{
    email?: string;
    isResetPassword?: string;
  }>();

  const { mutate: createPassword, isPending: isLoadingCreatePassword } = useCreatePassword();
  const { mutate: resetPassword, isPending: isLoadingResetPassword } = useResetPassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    setError,
  } = useForm({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = (data: any) => {
    if (isResetPassword === 'true' && email) {
      resetPassword(
        { email, password: data.password, confirmPassword: data.confirmPassword },
        {
          onSuccess: () => {
            setIsSuccess(true);
          },
          onError: () => {
            setError('password', { message: 'Something went wrong try again later' });
          },
        },
      );
      return;
    }
    if (email) {
      createPassword(
        { email, password: data.password, confirmPassword: data.confirmPassword },
        {
          onSuccess: async (data) => {
            if (data?.session?.access_token && data?.session?.refresh_token) {
              await login(data.session.access_token, data.session.refresh_token);
              return;
            }
            setIsSuccess(true);
          },
        },
      );
    }
  };

  return (
    <GradientScreenWrapper theme={theme}>
      {!isSuccess && <ScreenHeader title="Set Password" theme={theme} className="mb-10 px-8" />}

      {isSuccess ? (
        <View className="h-screen w-full items-center justify-center gap-4 px-8">
          <Icon name="SuccessMark" size={100} />
          <Text className="mt-5 text-center text-3xl font-bold text-dark-gray-500 dark:text-white">
            Password Changed!
          </Text>
          <Text className="text-center text-xl font-medium text-dark-gray-400">
            Your password has been changed successfully.
          </Text>
          <Button
            text="Back to Login"
            className="mt-20"
            onPress={() => router.push('/auth')}
            fullWidth
            classNameText="!text-2xl"
          />
        </View>
      ) : (
        <View className="w-full px-8">
          <Controller
            name="password"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="New Password"
                secureTextEntry={!isShowPassword}
                className="mt-10"
                theme={theme}
                value={value}
                onChangeText={(text) => {
                  clearErrors('password');
                  onChange(text);
                }}
                endElement={
                  <TouchableOpacity onPress={() => setIsShowPassword(!isShowPassword)}>
                    <Icon name={isShowPassword ? 'Eye' : 'EyeClose'} size={24} />
                  </TouchableOpacity>
                }
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="Confirm Password"
                secureTextEntry={!isShowPassword}
                className="mt-6"
                theme={theme}
                value={value}
                onChangeText={(text) => {
                  clearErrors('confirmPassword');
                  onChange(text);
                }}
                endElement={
                  <TouchableOpacity onPress={() => setIsShowPassword(!isShowPassword)}>
                    <Icon name={isShowPassword ? 'Eye' : 'EyeClose'} size={24} />
                  </TouchableOpacity>
                }
                error={errors.confirmPassword?.message}
              />
            )}
          />

          <Button
            text="Continue"
            className="mt-10"
            onPress={handleSubmit(onSubmit)}
            fullWidth
            classNameText="!text-2xl"
            loading={isLoadingCreatePassword || isLoadingResetPassword}
            disabled={isLoadingCreatePassword || isLoadingResetPassword}
          />
        </View>
      )}
    </GradientScreenWrapper>
  );
};
