const MAX_WORD_LENGTH = 45;
const VALID_WORD_REGEX = /^[a-zA-Z]+(?:[\s'-][a-zA-Z]+)*$/;

export function validateWord(input: string): string | null {
  const trimmed = normalizeWordInput(input);

  if (trimmed.length === 0) return 'Please enter a word to search.';
  if (trimmed.length < 2) return 'Enter at least 2 characters.';
  if (trimmed.length > MAX_WORD_LENGTH) return 'Please enter a shorter word or phrase.';
  if (!VALID_WORD_REGEX.test(trimmed)) return 'Please enter a valid English word.';

  return null;
}

export function normalizeWordInput(input: string): string {
  return input.trim().replace(/\s+/g, ' ');
}

export const WORD_INPUT_MAX_LENGTH = MAX_WORD_LENGTH;
