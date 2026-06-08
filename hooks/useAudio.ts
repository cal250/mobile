import { useCallback, useEffect, useRef } from 'react';
import * as Haptics from 'expo-haptics';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

import { useToast } from '@/context/ToastContext';

export type AudioPlaybackState = 'idle' | 'playing' | 'paused';

export function useAudio() {
  const player = useAudioPlayer(null, { updateInterval: 200 });
  const status = useAudioPlayerStatus(player);
  const activeUrlRef = useRef<string | null>(null);
  const finishedRef = useRef(false);
  const { showToast } = useToast();

  useEffect(() => {
    player.loop = false;
  }, [player]);

  const isPlaying = status.playing;
  const isPaused =
    !status.playing &&
    Boolean(activeUrlRef.current) &&
    status.isLoaded &&
    status.currentTime > 0.05 &&
    (status.duration <= 0 || status.currentTime < status.duration - 0.05);

  const state: AudioPlaybackState = isPlaying ? 'playing' : isPaused ? 'paused' : 'idle';

  const play = useCallback(
    async (url: string) => {
      if (!url) return;
      try {
        finishedRef.current = false;
        player.loop = false;

        if (activeUrlRef.current !== url) {
          player.replace(url);
          activeUrlRef.current = url;
        } else {
          player.seekTo(0);
        }

        player.play();
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {
        activeUrlRef.current = null;
        showToast({ type: 'error', message: 'Pronunciation could not be played.' });
      }
    },
    [player, showToast],
  );

  const pause = useCallback(() => {
    player.pause();
  }, [player]);

  const resume = useCallback(() => {
    if (!activeUrlRef.current) return;
    finishedRef.current = false;
    player.loop = false;
    player.play();
  }, [player]);

  const stop = useCallback(() => {
    player.loop = false;
    player.pause();
    try {
      player.seekTo(0);
    } catch {
      // Player may not have a loaded source yet.
    }
    activeUrlRef.current = null;
    finishedRef.current = false;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [player]);

  const toggle = useCallback(
    (url: string) => {
      if (!url) return;

      if (status.playing) {
        pause();
        return;
      }

      if (activeUrlRef.current === url && isPaused) {
        resume();
        return;
      }

      void play(url);
    },
    [isPaused, pause, play, resume, status.playing],
  );

  useEffect(() => {
    if (!status.didJustFinish || finishedRef.current) return;

    finishedRef.current = true;
    player.loop = false;
    player.pause();
    if (status.isLoaded) player.seekTo(0);
  }, [player, status.didJustFinish, status.isLoaded]);

  useEffect(() => {
    if (status.playing) finishedRef.current = false;
  }, [status.playing]);

  const canStop = state !== 'idle';

  return { canStop, isPaused, isPlaying, pause, play, resume, state, stop, toggle };
}
