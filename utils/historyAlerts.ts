import type { ConfirmRequest } from '@/context/ConfirmContext';

export function buildClearHistoryConfirm(onConfirm: () => void | Promise<void>): ConfirmRequest {
  return {
    confirmLabel: 'Clear all',
    destructive: true,
    message: 'Are you sure you want to remove every searched word? This cannot be undone.',
    onConfirm,
    title: 'Clear all history?',
  };
}

export function buildRemoveHistoryItemConfirm(
  word: string,
  onConfirm: () => void | Promise<void>,
): ConfirmRequest {
  return {
    confirmLabel: 'Remove',
    destructive: true,
    message: `Are you sure you want to remove "${word}" from your search history?`,
    onConfirm,
    title: 'Remove from history?',
  };
}
