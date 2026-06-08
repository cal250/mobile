const VALID_WORD_REGEX = /^[a-zA-Z\s'-]+$/;

export function validateWord(input: string): string | null {
  const trimmed = input.trim();

  if (trimmed.length === 0) return 'Please enter a word to search.';
  if (trimmed.length < 2) return 'Enter at least 2 characters.';
  if (!VALID_WORD_REGEX.test(trimmed)) return 'Please enter a valid English word.';

  return null;
}
