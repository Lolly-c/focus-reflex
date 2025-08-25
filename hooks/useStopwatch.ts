import { useEffect, useRef, useState } from 'react';

export const useStopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const run = () => {
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const start = () => {
    setIsRunning(true);
    setTime(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
    run();
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const onPause = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };

  const resume = () => {
    if (!isRunning) {
      setIsRunning(true);
      if (intervalRef.current) clearInterval(intervalRef.current);
      run();
    }
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    time: (time / 1000).toFixed(2),
    rawTime: time,
    start,
    stop,
    reset,
    onPause,
    resume,
    isRunning,
  };
};
