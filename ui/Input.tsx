import React, { useState } from 'react';
import { TextInput, Text, View, TextInputProps } from 'react-native';
import { SunkenWrapper } from './Wrappers/SunkenWrapper';
import { cn } from '../utils/classnames';

type InputProps = TextInputProps & {
  label?: string;
  startElement?: React.ReactNode;
  endElement?: React.ReactNode;
  theme?: 'light' | 'dark';
  error?: string; // новий проп
};

export const Input = ({
  label,
  startElement,
  endElement,
  theme = 'dark',
  placeholder,
  value,
  onChangeText,
  className,
  error,
  ...rest
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="relative w-full">
      {label && (
        <Text className="leading-xl pb-2 pl-6 text-start text-xl font-semibold tracking-[0.38px] text-dark-text-secondary">
          {label}
        </Text>
      )}

      <SunkenWrapper
        level={isFocused ? 1 : 3}
        height={62}
        borderRadius={40}
        theme={theme}
        className={cn(
          'w-full',
          error && 'border border-error-500', // підсвітка рамки при помилці
          className,
        )}
      >
        <View className="w-full flex-row items-center px-4">
          {startElement && <View className="mr-3">{startElement}</View>}

          <TextInput
            className={cn(
              '!h-20 flex-1 pb-2 pl-1 text-lg text-dark-background dark:text-light-background',
              'placeholder:text-xl placeholder:font-semibold placeholder:text-gray-500',
            )}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...rest}
          />

          {endElement && <View className="ml-3">{endElement}</View>}
        </View>
      </SunkenWrapper>

      {error && (
        <Text className="absolute -bottom-5 left-6 text-sm font-medium text-error-500">
          {error}
        </Text>
      )}
    </View>
  );
};
