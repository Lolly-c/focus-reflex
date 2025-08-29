import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'expo-router';

import { DotType } from '@/screens/PrecisionDropGameScreen';

export const NUM_SEGMENTS = 6;
export const DOT_RADIUS = 25;
export const BLOCK_HEIGHT = 68;
export const INITIAL_FALL_SPEED = 220;

export const SPAWN_INTERVAL = 1200;

export const REPAINT_FPS = 80;

export const SPEED_INCREMENT_EVERY = 5;
export const SPEED_INCREMENT = 50;

export const SPAWN_INTERVAL_DECREMENT_EVERY = SPEED_INCREMENT_EVERY;
export const SPAWN_INTERVAL_DECREMENT = 200;
export const MIN_SPAWN_INTERVAL = 800;

export const usePrecisionDropGame = (fieldWidth: number, fieldHeight: number) => {
  const router = useRouter();

  const [dots, setDots] = useState<DotType[]>([]);
  const [pattern, setPattern] = useState<0 | 1>(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const dotsRef = useRef<DotType[]>([]);
  const patternRef = useRef<0 | 1>(pattern);
  const gameOverRef = useRef(gameOver);
  const pausedRef = useRef(paused);
  const gameOverTimeoutRef = useRef<number | null>(null);

  const fallSpeedRef = useRef(INITIAL_FALL_SPEED);

  const spawnIntervalRef = useRef<number>(SPAWN_INTERVAL);

  const lastSpawn = useRef<number>(0);
  const lastTs = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const accumulatedMsRef = useRef(0);
  const repaintInterval = 1000 / REPAINT_FPS;

  const countdownTimerRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  const spawnDot = useCallback(
    (ts?: number) => {
      if (!fieldWidth) return;
      const segmentWidth = fieldWidth / NUM_SEGMENTS;
      const col = Math.floor(Math.random() * NUM_SEGMENTS);
      const x = col * segmentWidth + segmentWidth / 1.7;
      const dot: DotType = {
        id: Math.random().toString(36).slice(2),
        x,
        y: -DOT_RADIUS,
        r: DOT_RADIUS,
        status: 'falling',
        passedGate: false,
      };
      dotsRef.current.push(dot);
      if (ts != null) lastSpawn.current = ts;
    },
    [fieldWidth],
  );

  const stopLoop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastTs.current = 0;
    accumulatedMsRef.current = 0;
  }, []);

  const tick = useCallback(
    (ts: number) => {
      if (!lastTs.current) lastTs.current = ts;
      const dt = (ts - lastTs.current) / 1000;
      lastTs.current = ts;

      const ready = fieldWidth > 0 && fieldHeight > 0;

      if (ready && !pausedRef.current) {
        const segmentWidth = fieldWidth / NUM_SEGMENTS;
        const gateY = fieldHeight - BLOCK_HEIGHT;

        // Використовуємо динамічний інтервал спавну
        if (!gameOverRef.current && ts - lastSpawn.current > spawnIntervalRef.current) {
          spawnDot(ts);
        }

        for (const d of dotsRef.current) {
          if (d.status !== 'falling') continue;
          d.y += fallSpeedRef.current * dt;

          if (!d.passedGate) {
            const col = Math.floor(d.x / segmentWidth);
            if (col >= 0 && col < NUM_SEGMENTS) {
              const isBlockNow = col % 2 === patternRef.current;
              const inGateZone = d.y + d.r >= gateY && d.y - d.r <= gateY + BLOCK_HEIGHT;

              if (inGateZone) {
                if (isBlockNow) {
                  d.status = 'hit';
                  d.y = gateY - d.r;
                  if (!gameOverRef.current) {
                    gameOverRef.current = true;
                    setGameOver(true);
                  }
                } else {
                  d.passedGate = true;
                }
              }
            }
          }

          if (d.passedGate && d.y - d.r > fieldHeight) {
            if (!gameOverRef.current) {
              setScore((v) => {
                const newScore = v + 1;

                // Прискорення падіння
                if (newScore % SPEED_INCREMENT_EVERY === 0) {
                  fallSpeedRef.current += SPEED_INCREMENT;
                }

                // Зменшення інтервалу спавну
                if (newScore % SPAWN_INTERVAL_DECREMENT_EVERY === 0) {
                  spawnIntervalRef.current = Math.max(
                    MIN_SPAWN_INTERVAL,
                    spawnIntervalRef.current - SPAWN_INTERVAL_DECREMENT,
                  );
                }

                return newScore;
              });
            }
            d.status = 'scored';
          }
        }

        dotsRef.current = dotsRef.current.filter((d) => d.status !== 'scored');

        accumulatedMsRef.current += dt * 1000;
        if (accumulatedMsRef.current >= repaintInterval) {
          setDots(dotsRef.current.map((d) => ({ ...d })));
          accumulatedMsRef.current = 0;
        }
      }

      if (runningRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    },
    [fieldWidth, fieldHeight, spawnDot],
  );

  const startLoop = useCallback(() => {
    if (runningRef.current) return;
    runningRef.current = true;
    lastTs.current = 0;
    accumulatedMsRef.current = 0;
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const resetGame = useCallback(() => {
    dotsRef.current = [];
    setDots([]);
    gameOverRef.current = false;
    setGameOver(false);
    setScore(0);
    patternRef.current = 0;
    setPattern(0);
    lastTs.current = 0;
    lastSpawn.current = 0;

    // Скидаємо швидкість падіння та інтервал спавну до стартових
    fallSpeedRef.current = INITIAL_FALL_SPEED;
    spawnIntervalRef.current = SPAWN_INTERVAL;
  }, []);

  const onPause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      if (next) stopLoop();
      else startLoop();
      return next;
    });
  }, [startLoop, stopLoop]);

  // -------------------- Countdown --------------------
  useEffect(() => {
    patternRef.current = pattern;
  }, [pattern]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!startedRef.current && fieldWidth > 0 && fieldHeight > 0) {
      startedRef.current = true;
      setCountdown(3);
    }
  }, [fieldWidth, fieldHeight]);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      countdownTimerRef.current = setTimeout(
        () => setCountdown((c) => (c ? c - 1 : 0)),
        1000,
      ) as unknown as number;

      return () => {
        if (countdownTimerRef.current != null) {
          clearTimeout(countdownTimerRef.current);
          countdownTimerRef.current = null;
        }
      };
    } else if (countdown === 0) {
      resetGame();
      startLoop();
      setCountdown(null);
    }
  }, [countdown, resetGame, startLoop]);

  useEffect(() => {
    if (gameOver) {
      stopLoop();
      gameOverTimeoutRef.current = setTimeout(() => {
        router.push({ pathname: '/precision-drop/result', params: { result: score.toString() } });
      }, 500) as unknown as number;
    }
    return () => {
      if (gameOverTimeoutRef.current != null) {
        clearTimeout(gameOverTimeoutRef.current);
        gameOverTimeoutRef.current = null;
      }
    };
  }, [gameOver, router, score, stopLoop]);

  // -------------------- Cleanup --------------------
  useEffect(() => {
    return () => {
      stopLoop();
      if (countdownTimerRef.current != null) clearTimeout(countdownTimerRef.current);
    };
  }, [stopLoop]);

  return {
    dots,
    pattern,
    setPattern,
    score,
    gameOver,
    paused,
    countdown,
    onPause,
    resetGame,
  };
};
