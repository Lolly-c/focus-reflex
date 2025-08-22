import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { useThemeSwitcher } from '@/context/ThemeContext';
import {
  Button,
  GradientScreenWrapper,
  Icon,
  IconButton,
  Input,
  RaisedWrapper,
  SunkenWrapper,
} from '@/ui';
import { useLogin, useRegister } from '@/hooks/useAuthActions';

import { useOAuthLogin } from '@/hooks/useOAuthLogin';

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signUpSchema = z.object({
  email: z.string().email('Invalid email'),
});

export const AuthScreen = () => {
  const { signInWithProvider } = useOAuthLogin();

  const { mutate, isPending } = useLogin();
  const { mutate: registerMutate, isPending: registerLoading } = useRegister();

  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const schema = isSignUp ? signUpSchema : loginSchema;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: isSignUp ? { email: '' } : { email: '', password: '' },
  });

  useEffect(() => {
    reset(isSignUp ? { email: '' } : { email: '', password: '' });
  }, [isSignUp, reset]);

  const onSubmit = ({ email, password }: any) => {
    if (!isSignUp) {
      mutate(
        { email, password },
        {
          onSuccess: () => {
            router.push({ pathname: '/' });
          },
          onError: (data) => {
            setError('password', { message: 'Invalid email or password' });
            setError('email', { message: 'Invalid email or password' });
          },
        },
      );
      return;
    }

    registerMutate(email, {
      onSuccess: (data) => {
        router.push({
          pathname: '/auth/email-verification',
          params: { email, id: data?.user?.id },
        });
      },

      onError: () => {
        setError('email', { message: 'Email already exists' });
      },
    });
  };

  return (
    <GradientScreenWrapper theme={theme}>
      {isSignUp ? (
        <View className="w-full px-8 pt-28">
          <Text className="text-center text-3xl font-bold text-dark-gray-500 dark:text-white">
            Create an account
          </Text>
          <Text className="pt-10 text-center text-3xl font-bold text-warning-400">
            We’ll send a verification code to your email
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
                onChangeText={onChange}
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
            loading={registerLoading}
            disabled={registerLoading}
          />
        </View>
      ) : (
        <View className="w-full px-8 pt-28">
          <Text className="text-center text-3xl font-bold text-dark-gray-500 dark:text-white ">
            Log In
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
                onChangeText={onChange}
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="Password"
                className="mt-10"
                theme={theme}
                secureTextEntry={!isShowPassword}
                endElement={
                  <TouchableOpacity onPress={() => setIsShowPassword(!isShowPassword)}>
                    <Icon name={isShowPassword ? 'Eye' : 'EyeClose'} size={24} />
                  </TouchableOpacity>
                }
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
              />
            )}
          />

          <View className="flex-row items-center justify-end">
            <TouchableOpacity onPress={() => router.push('/auth/reset-password')}>
              <Text className="w-full p-1 text-end text-sm font-medium text-dark-text-link">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          <Button
            text="Log In"
            className="mt-10"
            onPress={handleSubmit(onSubmit)}
            fullWidth
            classNameText="!text-2xl"
            loading={isPending}
            disabled={isPending}
          />
        </View>
      )}

      <View className="mt-28 items-center justify-center px-8">
        <Text className="text-center text-2xl font-bold text-dark-gray-500">
          {isSignUp ? 'Or sign up with:' : 'Or log in with:'}
        </Text>
        <View className="w-full flex-row items-center justify-between p-10">
          <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
            <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
              <IconButton
                onPress={() => signInWithProvider('facebook')}
                theme={theme}
                icon={<Icon name={'Facebook'} size={24} />}
                size={60}
              />
            </SunkenWrapper>
          </RaisedWrapper>

          <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
            <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
              <IconButton
                onPress={() => signInWithProvider('google')}
                theme={theme}
                icon={<Icon name={'Google'} size={24} />}
                size={60}
              />
            </SunkenWrapper>
          </RaisedWrapper>

          {Platform.OS === 'ios' ? (
            <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
              <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
                <IconButton
                  onPress={() => signInWithProvider('apple')}
                  theme={theme}
                  icon={<Icon name={'Apple'} size={24} />}
                  size={60}
                />
              </SunkenWrapper>
            </RaisedWrapper>
          ) : null}
        </View>

        {isSignUp ? (
          <View className="mt-10 flex-row items-center justify-center gap-3">
            <Text className="text-xl font-bold text-dark-gray-500 dark:text-white">
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => setIsSignUp(false)}>
              <Text className="text-xl font-bold text-primary-500">Log In</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="mt-10 flex-row items-center justify-center gap-3">
            <Text className="text-xl font-bold text-dark-gray-500 dark:text-white">
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={() => setIsSignUp(true)}>
              <Text className="text-xl font-bold text-primary-500">Sign Up</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </GradientScreenWrapper>
  );
};
