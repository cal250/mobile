import axios, { AxiosError } from 'axios';

import { API_TIMEOUT_MS, BASE_URL, HTTP_STATUS } from '@/constants/api';
import type { AppError, DictionaryResponse } from '@/types/dictionary';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchWord(word: string): Promise<DictionaryResponse> {
  const trimmed = word.trim().toLowerCase();

  try {
    const response = await client.get<DictionaryResponse>(encodeURIComponent(trimmed));
    return response.data;
  } catch (error) {
    throw classifyError(error);
  }
}

function classifyError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    if (axiosError.response?.status === HTTP_STATUS.NOT_FOUND) {
      return { kind: 'not_found', message: 'Word not found in the dictionary.' };
    }

    if (!axiosError.response) {
      return { kind: 'network', message: 'Network error. Check your connection.' };
    }
  }

  return { kind: 'unknown', message: 'An unexpected error occurred.' };
}
