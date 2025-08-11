import React, { useRef, useState } from 'react';
import { View, TextInput, NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';
import { SunkenWrapper } from './Wrappers/SunkenWrapper';
import { cn } from '../utils/classnames';

type InputCodeProps = {
  cellsCount?: number;
  value: string;
  onChange: (code: string) => void;
  onComplete?: (code: string) => void;
  theme?: 'light' | 'dark';
  cellSize?: number;
  className?: string;
  error?: string;
};

export const InputCode = ({
  cellsCount = 4,
  value,
  onChange,
  onComplete,
  theme = 'dark',
  cellSize = 62,
  className,
  error,
}: InputCodeProps) => {
  const inputsRef = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    let newValue = value.split('');

    if (text.length > 1) {
      const pasted = text.split('').slice(0, cellsCount);
      onChange(pasted.join(''));
      if (pasted.length === cellsCount && onComplete) {
        onComplete(pasted.join(''));
      }
      return;
    }

    newValue[index] = text;
    const joinedValue = newValue.join('');
    onChange(joinedValue);

    if (text && index < cellsCount - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (joinedValue.length === cellsCount && !joinedValue.includes('') && onComplete) {
      onComplete(joinedValue);
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <View className={cn('flex-row justify-center gap-5', className)}>
      {Array.from({ length: cellsCount }).map((_, index) => (
        <SunkenWrapper
          key={index}
          level={2}
          height={cellSize}
          borderRadius={12}
          theme={theme}
          className={cn(
            'items-center justify-center',
            error && 'border border-error-500',
            className,
          )}
        >
          <TextInput
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            value={value[index] || ''}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            className={cn(
              'w-20 text-center text-xl font-semibold text-dark-background dark:text-light-background',
            )}
            placeholder="_"
          />
        </SunkenWrapper>
      ))}
    </View>
  );
};
