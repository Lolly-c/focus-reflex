import React, { useState } from 'react';
import { TextInput, Text, View, TextInputProps } from 'react-native';

import { SunkenWrapper } from './Wrrappers/SunkenWrapper';
import { cn } from '../utils/classnames';

type InputProps = TextInputProps & {
  label?: string;
  startElement?: React.ReactNode;
  endElement?: React.ReactNode;
  theme?: 'light' | 'dark';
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
  ...rest
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="w-full">
      {label && (
        <Text className="leading-xl text-dark-text-secondary pb-2 pl-6 text-start text-xl font-semibold tracking-[0.38px]">
          {label}
        </Text>
      )}

      <SunkenWrapper
        level={isFocused ? 1 : 3}
        height={62}
        borderRadius={40}
        theme={theme}
        className={cn('w-full', className)}
      >
        <View className="w-full flex-row items-center px-4">
          {startElement && <View className="mr-3">{startElement}</View>}

          <TextInput
            className={cn(
              '!h-20 flex-1 pb-2 pl-1 text-lg text-dark-background dark:text-light-background',
              'placeholder:font-semibold placeholder:text-gray-500',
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
    </View>
  );
};
