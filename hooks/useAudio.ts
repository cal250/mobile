import { useCallback, useEffect, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

import { useToast } from '@/context/ToastContext';

export type AudioState = 'idle' | 'playing' | 'paused' | 'error';

export function useAudio() {
  const [state, setState] = useState<AudioState>('idle');
  const player = useAudioPlayer(null, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);
  const { showToast } = useToast();

  const play = useCallback(async (url: string) => {
    try {
      player.replace(url);
      player.seekTo(0);
      player.play();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setState('playing');
    } catch {
      setState('error');
      showToast({ type: 'error', message: 'Pronunciation could not be played.' });
    }
  }, [player, showToast]);

  const pause = useCallback(async () => {
    player.pause();
    setState('paused');
  }, [player]);

  const stop = useCallback(async () => {
    player.pause();
    player.seekTo(0);
    setState('idle');
  }, [player]);

  useEffect(() => {
    if (status.didJustFinish) {
      player.seekTo(0);
      setState('idle');
    }
  }, [player, status.didJustFinish]);

  return { hasError: state === 'error', isPlaying: state === 'playing', pause, play, state, stop };
}
