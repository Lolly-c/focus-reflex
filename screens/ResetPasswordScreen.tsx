import { useRouter } from 'expo-router';
import { View, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper, Input } from '@/ui';
import { ScreenHeader } from '@/components';
import { useForgotPassword } from '@/hooks/useAuthActions';

const resetPasswordSchema = z.object({
  email: z.string().email({ message: 'Invalid email' }),
});

export const ResetPasswordScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    setError,
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = ({ email }: any) => {
    forgotPassword(email, {
      onSuccess: (data) => {
        router.push({
          pathname: '/auth/email-verification',
          params: { email: email, isResetPassword: 'true' },
        });
      },
      onError: (error) => {
        setError('email', { message: 'Email does not exist' });
      },
    });
  };

  return (
    <GradientScreenWrapper theme={theme}>
      <ScreenHeader title="Reset Password" theme={theme} className="mb-10 px-8" />
      <View className="w-full px-8">
        <Text className=" text-center text-2xl font-bold text-warning-400">
          Enter your email — we’ll send a reset code
        </Text>
        <Controller
          name="email"
          control={control}
          render={({ field: { onChange, value } }) => (
            <Input
              placeholder="Email"
              className="mt-10"
              theme={theme}
              value={value}
              onChangeText={(text) => {
                clearErrors('email');
                onChange(text);
              }}
              error={errors.email?.message}
            />
          )}
        />

        <Button
          text="Get Verification Code"
          className="mt-10"
          onPress={handleSubmit(onSubmit)}
          fullWidth
          classNameText="!text-2xl"
          loading={isPending}
          disabled={isPending}
        />
      </View>
    </GradientScreenWrapper>
  );
};
