# AGENT.md — LexiTech Dictionary Mobile App
> Engineering Reference for Agents & Developers · React Native + Expo · TypeScript

---

## 1. Project Identity

| Field         | Value                                                      |
|---------------|------------------------------------------------------------|
| App name      | LexiTech Dictionary                                        |
| Platform      | iOS + Android (cross-platform via Expo)                    |
| Language      | TypeScript (strict mode)                                   |
| Framework     | React Native + Expo SDK 51+                                |
| Navigation    | React Navigation v6 — Drawer                               |
| HTTP client   | axios                                                      |
| Audio         | expo-av                                                    |
| Storage       | @react-native-async-storage/async-storage                  |
| Fonts         | @expo-google-fonts/playfair-display                        |
| Testing       | Expo CLI (Expo Go on device/emulator)                      |
| API           | Free Dictionary API — `https://api.dictionaryapi.dev/api/v2/entries/en/` |

---

## 2. Quick-Start Commands

```bash
# Install dependencies (first time)
npm install

# Start dev server (opens Expo DevTools)
npx expo start

# Start on Android emulator specifically
npx expo start --android

# Start on iOS simulator specifically
npx expo start --ios

# Clear Metro bundler cache (use when modules misbehave)
npx expo start --clear

# Type-check without building
npx tsc --noEmit

# Lint the project
npx eslint src/ --ext .ts,.tsx

# Install a new Expo-compatible package
npx expo install <package-name>

# Install a non-Expo package
npm install <package-name>
```

> **Rule:** Always use `npx expo install` for packages that have native modules (expo-av, async-storage, etc.). This ensures the version is compatible with the current Expo SDK. Use plain `npm install` only for pure JS packages (axios, lodash, etc.).

---

## 3. Repository Structure

```
lexi-tech-dictionary/
├── App.tsx                        ← Entry point; font loading, splash, navigation
├── app.json                       ← Expo config (splash, icons, permissions)
├── tsconfig.json                  ← TypeScript config (strict: true)
├── .eslintrc.js                   ← ESLint config
├── assets/
│   ├── splash.png                 ← Native splash (1242×2688, bg #1C1917)
│   ├── splash-*.png               ← Android density variants
│   ├── icon.png                   ← App icon (1024×1024)
│   └── adaptive-icon.png          ← Android adaptive icon
└── src/
    ├── constants/
    │   ├── theme.ts               ← Colors, Typography, Spacing, Radius, Shadows
    │   └── api.ts                 ← BASE_URL and API constants
    ├── types/
    │   └── dictionary.ts          ← All TypeScript interfaces for API responses
    ├── services/
    │   ├── dictionaryApi.ts       ← axios wrapper — fetchWord(word: string)
    │   ├── audioService.ts        ← expo-av wrapper — play/stop/cleanup
    │   └── storageService.ts      ← AsyncStorage wrapper — history CRUD
    ├── context/
    │   ├── AppContext.tsx          ← Global state provider
    │   └── ToastContext.tsx        ← Global toast notification system
    ├── hooks/
    │   ├── useWordSearch.ts        ← Search logic + loading/error state
    │   ├── useSearchHistory.ts     ← History read/write/dedup
    │   └── useAudio.ts             ← Audio playback state machine
    ├── navigation/
    │   ├── DrawerNavigator.tsx     ← Root drawer navigator
    │   └── HistoryScreen.tsx       ← Drawer content component
    ├── screens/
    │   ├── AnimatedSplashScreen.tsx ← In-app animated splash
    │   ├── SearchScreen.tsx         ← Main search UI
    │   └── WordDetailScreen.tsx     ← Word definition display
    └── components/
        ├── SearchBar.tsx
        ├── SearchButton.tsx
        ├── RecentChips.tsx
        ├── WordTitle.tsx
        ├── PhoneticRow.tsx
        ├── AudioButton.tsx
        ├── POSPill.tsx
        ├── DefinitionItem.tsx
        ├── SectionDivider.tsx
        ├── SkeletonLoader.tsx
        ├── ErrorState.tsx
        ├── EmptyState.tsx
        └── Toast.tsx
```

---

## 4. TypeScript Interfaces

All API types live in `src/types/dictionary.ts`. **Never inline API response types in components.**

```ts
// src/types/dictionary.ts

export interface Phonetic {
  text?: string;
  audio?: string;
  sourceUrl?: string;
}

export interface Definition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface Meaning {
  partOfSpeech: string;
  definitions: Definition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic?: string;
  phonetics: Phonetic[];
  meanings: Meaning[];
  license?: { name: string; url: string };
  sourceUrls?: string[];
}

// API returns an array of entries for a word
export type DictionaryResponse = DictionaryEntry[];

// Possible API error shape (when word not found)
export interface APIErrorResponse {
  title: string;       // e.g. "No Definitions Found"
  message: string;     // e.g. "Sorry pal, we couldn't find definitions for the word you were looking for."
  resolution: string;
}

// Internal app state shape
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export type ErrorKind = 'not_found' | 'network' | 'unknown';

export interface AppError {
  kind: ErrorKind;
  message: string;
}

export interface SearchHistoryItem {
  word: string;
  searchedAt: number;   // Unix timestamp ms
}
```

---

## 5. API Service

### 5.1 Base Config (`src/constants/api.ts`)

```ts
export const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

export const API_TIMEOUT_MS = 10_000;   // 10 seconds

export const HTTP_STATUS = {
  NOT_FOUND: 404,
} as const;
```

### 5.2 Dictionary API Service (`src/services/dictionaryApi.ts`)

```ts
import axios, { AxiosError } from 'axios';
import { BASE_URL, API_TIMEOUT_MS } from '../constants/api';
import type { DictionaryResponse, AppError } from '../types/dictionary';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchWord(word: string): Promise<DictionaryResponse> {
  const trimmed = word.trim().toLowerCase();

  try {
    const response = await client.get<DictionaryResponse>(
      encodeURIComponent(trimmed)
    );
    return response.data;
  } catch (error) {
    throw classifyError(error);
  }
}

function classifyError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError;

    if (axiosErr.response?.status === 404) {
      return { kind: 'not_found', message: 'Word not found in the dictionary.' };
    }

    if (!axiosErr.response) {
      // No response = network/timeout issue
      return { kind: 'network', message: 'Network error. Check your connection.' };
    }
  }

  return { kind: 'unknown', message: 'An unexpected error occurred.' };
}
```

**Rules for this file:**
- Never import React or any UI component here — it is pure service logic
- Always encode the word with `encodeURIComponent` before appending to URL
- Always lowercase + trim the word before sending
- The function throws `AppError` (never raw axios errors) so callers always get a typed error

---

## 6. Audio Service (`src/services/audioService.ts`)

```ts
import { Audio } from 'expo-av';

let soundInstance: Audio.Sound | null = null;

export async function playAudio(url: string): Promise<void> {
  await stopAudio();   // always stop any existing playback first

  const { sound } = await Audio.Sound.createAsync(
    { uri: url },
    { shouldPlay: true }
  );
  soundInstance = sound;

  sound.setOnPlaybackStatusUpdate((status) => {
    if (status.isLoaded && status.didJustFinish) {
      cleanup();
    }
  });
}

export async function stopAudio(): Promise<void> {
  if (soundInstance) {
    await soundInstance.stopAsync();
    await cleanup();
  }
}

async function cleanup(): Promise<void> {
  if (soundInstance) {
    await soundInstance.unloadAsync();
    soundInstance = null;
  }
}

// Call this in the component's useEffect cleanup
export async function unloadAudio(): Promise<void> {
  await cleanup();
}
```

**Rules for this file:**
- Always call `stopAudio()` before loading a new sound — never stack sounds
- Always call `unloadAsync()` when done — native audio resources must be freed
- The `soundInstance` is module-level singleton — only one audio file plays at a time across the entire app
- Wrap all calls in try/catch at the call site (in `useAudio.ts`), not inside the service

---

## 7. Storage Service (`src/services/storageService.ts`)

```ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SearchHistoryItem } from '../types/dictionary';

const HISTORY_KEY = '@lexi_search_history';
const MAX_HISTORY_ITEMS = 50;

export async function getHistory(): Promise<SearchHistoryItem[]> {
  const raw = await AsyncStorage.getItem(HISTORY_KEY);
  return raw ? (JSON.parse(raw) as SearchHistoryItem[]) : [];
}

export async function addToHistory(word: string): Promise<SearchHistoryItem[]> {
  const existing = await getHistory();

  // Deduplicate: remove old entry of same word, prepend new one
  const filtered = existing.filter(
    (item) => item.word.toLowerCase() !== word.toLowerCase()
  );

  const updated: SearchHistoryItem[] = [
    { word: word.toLowerCase(), searchedAt: Date.now() },
    ...filtered,
  ].slice(0, MAX_HISTORY_ITEMS);

  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  return updated;
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
```

**Rules for this file:**
- All words stored in lowercase
- New searches always go to the top (index 0) — most recent first
- Duplicates are removed before prepending — a re-searched word moves to top, not duplicated
- Cap at `MAX_HISTORY_ITEMS = 50` to avoid unbounded storage growth
- Wrap all calls in try/catch at the call site (in `useSearchHistory.ts`)

---

## 8. Custom Hooks

### 8.1 `useWordSearch` (`src/hooks/useWordSearch.ts`)

Owns the full search lifecycle: validate → fetch → update history → handle errors.

```ts
// Returns:
{
  status: SearchStatus;          // 'idle' | 'loading' | 'success' | 'error'
  entries: DictionaryResponse;   // populated on success
  error: AppError | null;        // populated on error
  search: (word: string) => Promise<void>;
  reset: () => void;
}
```

**Behaviour contract:**
- `search('')` is a no-op (validated before calling)
- On success: calls `addToHistory`, updates `AppContext.wordData`, navigates to `WordDetail`
- On error: sets `error` state, triggers toast notification, does NOT add to history
- `reset()` returns to `idle` state (used when user clears the search input)

### 8.2 `useSearchHistory` (`src/hooks/useSearchHistory.ts`)

```ts
// Returns:
{
  history: SearchHistoryItem[];
  addWord: (word: string) => Promise<void>;
  clearAll: () => Promise<void>;
  isLoading: boolean;
}
```

Loads history from AsyncStorage on mount. Keeps in-memory state in sync after every mutation.

### 8.3 `useAudio` (`src/hooks/useAudio.ts`)

```ts
// Returns:
{
  isPlaying: boolean;
  play: (url: string) => Promise<void>;
  stop: () => Promise<void>;
  hasError: boolean;
}
```

Wraps `audioService` with React state. Handles errors (sets `hasError`, triggers toast). Calls `unloadAudio()` in `useEffect` cleanup to prevent memory leaks on unmount.

---

## 9. Global State (`src/context/AppContext.tsx`)

Keep global state minimal. Only values that are genuinely shared across screens live here.

```ts
interface AppState {
  wordData: DictionaryResponse | null;   // current search result
  currentWord: string;                   // the searched word string
  searchHistory: SearchHistoryItem[];    // kept in sync with AsyncStorage
}

interface AppContextValue extends AppState {
  setWordData: (data: DictionaryResponse, word: string) => void;
  setSearchHistory: (history: SearchHistoryItem[]) => void;
}
```

**What does NOT go in context:**
- `isLoading` — local to `useWordSearch`
- `error` — local to `useWordSearch`
- `isPlaying` (audio) — local to `useAudio`
- Any transient UI state (input value, scroll position, modal open/closed)

---

## 10. Toast System (`src/context/ToastContext.tsx`)

Global toast visible from any screen. Consumed via `useToast()` hook.

```ts
// Hook API
const { showToast } = useToast();

showToast({
  type: 'success' | 'error' | 'info',
  message: string,
  duration?: number,   // default 3000ms
});
```

**Usage in screens/hooks:**

```ts
// After successful search
showToast({ type: 'success', message: `Loaded: "${word}"` });

// Word not found
showToast({ type: 'error', message: `"${word}" not found in the dictionary.` });

// Network error
showToast({ type: 'error', message: 'No connection. Check your internet.' });

// History cleared
showToast({ type: 'info', message: 'Search history cleared.' });
```

`ToastProvider` must wrap the entire app inside `NavigationContainer` in `App.tsx`.

---

## 11. Navigation Setup (`src/navigation/DrawerNavigator.tsx`)

```ts
// Stack: Search → WordDetail (slide from right)
// Drawer content: HistoryScreen
// Drawer opens from: header hamburger icon OR left-edge swipe

const Drawer = createDrawerNavigator();

// Drawer config:
drawerStyle: { backgroundColor: Colors.bg.secondary, width: 300 }
drawerContent: (props) => <HistoryScreen {...props} />
overlayColor: Colors.bg.overlay

// Screen options (applied to all screens):
headerStyle:      { backgroundColor: Colors.bg.dark }
headerTintColor:  Colors.ink.inverted
headerTitleStyle: { fontFamily: Typography.family.display, fontSize: 20 }
```

**History item tap flow:**
1. User taps a word in `HistoryScreen`
2. Close the drawer: `navigation.closeDrawer()`
3. Navigate to Search screen: `navigation.navigate('Search')`
4. Call `search(word)` from `useWordSearch` — this triggers the full API fetch and navigates to `WordDetail`

---

## 12. Input Validation Rules

All validation happens **before** any API call is made. Validation lives in `useWordSearch.ts`, not in the component.

| Rule                              | Error message shown to user                            |
|-----------------------------------|--------------------------------------------------------|
| Empty string after trim           | "Please enter a word to search."                       |
| Less than 2 characters            | "Enter at least 2 characters."                         |
| Contains digits only              | "Please enter a valid English word."                   |
| Contains special characters only  | "Please enter a valid English word."                   |

Validation errors are shown inline below the `SearchBar` (not as a toast) using a small red `Text` component that fades in.

```ts
// Validation regex
const VALID_WORD_REGEX = /^[a-zA-Z\s'-]+$/;

export function validateWord(input: string): string | null {
  const trimmed = input.trim();
  if (trimmed.length === 0) return 'Please enter a word to search.';
  if (trimmed.length < 2)   return 'Enter at least 2 characters.';
  if (!VALID_WORD_REGEX.test(trimmed)) return 'Please enter a valid English word.';
  return null;   // null = valid
}
```

---

## 13. Error Handling Contract

Every async operation must follow this pattern — no unhandled promise rejections:

```ts
// Pattern: always try/catch, always handle both success and error paths
const search = async (word: string) => {
  const validationError = validateWord(word);
  if (validationError) {
    setInlineError(validationError);
    return;
  }

  setStatus('loading');
  setError(null);

  try {
    const data = await fetchWord(word);
    setWordData(data, word);
    await addToHistory(word);
    setStatus('success');
    showToast({ type: 'success', message: `Loaded: "${word}"` });
    navigation.navigate('WordDetail');
  } catch (err) {
    const appError = err as AppError;
    setError(appError);
    setStatus('error');
    showToast({ type: 'error', message: appError.message });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } finally {
    setStatus((prev) => (prev === 'loading' ? 'error' : prev));
    // Note: status is already set in catch; finally only catches missed cases
  }
};
```

**Never:**
- Let errors bubble up to React's error boundary from async operations
- Show raw axios error messages to the user
- Leave `isLoading` as `true` if an error occurs (always reset in catch/finally)
- Crash the app on a malformed API response — use optional chaining everywhere

---

## 14. Coding Conventions

### 14.1 Component Structure

Every component file follows this order:

```ts
// 1. Imports (React, RN, third-party, internal)
// 2. Type definitions (Props interface)
// 3. Component function
//    a. Hooks (useState, useRef, useContext, custom hooks)
//    b. Derived values / computations
//    c. Event handlers
//    d. useEffect
//    e. Early returns (loading, error, empty)
//    f. JSX return
// 4. StyleSheet.create (at the bottom of file, never inline for reused styles)
// 5. Export default
```

### 14.2 Naming Conventions

| Item                  | Convention            | Example                        |
|-----------------------|-----------------------|--------------------------------|
| Components            | PascalCase            | `SearchBar`, `POSPill`         |
| Custom hooks          | camelCase, `use` prefix | `useWordSearch`, `useAudio`  |
| Services              | camelCase             | `fetchWord`, `playAudio`       |
| Constants             | SCREAMING_SNAKE_CASE  | `BASE_URL`, `MAX_HISTORY_ITEMS`|
| TypeScript interfaces | PascalCase            | `DictionaryEntry`, `AppError`  |
| TypeScript types      | PascalCase            | `SearchStatus`, `ErrorKind`    |
| Context files         | PascalCase + Context  | `AppContext`, `ToastContext`    |
| Screen files          | PascalCase + Screen   | `SearchScreen`, `WordDetailScreen` |
| Style keys            | camelCase             | `container`, `headerText`      |

### 14.3 StyleSheet Rules

```ts
// ✅ CORRECT — StyleSheet.create at bottom, referenced by name
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
    paddingHorizontal: Spacing.base,
  },
});

// ❌ WRONG — inline style objects create new objects on every render
<View style={{ flex: 1, backgroundColor: Colors.bg.primary }} />

// Exception: dynamic styles (driven by state/props) use inline with StyleSheet.flatten or array syntax
<View style={[styles.container, isLoading && styles.containerLoading]} />
```

### 14.4 TypeScript Rules

- `strict: true` in `tsconfig.json` — no implicit `any`
- Prefer `interface` over `type` for object shapes
- Use `type` for union types and aliases: `type SearchStatus = 'idle' | 'loading' | ...`
- No `as any` casts — if you need a cast, use `as unknown as T` and add a comment explaining why
- All props interfaces are named `{ComponentName}Props`
- Optional props use `?`, not `| undefined`

### 14.5 Import Order

```ts
// 1. React
import React, { useState, useEffect, useRef } from 'react';

// 2. React Native built-ins
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

// 3. Expo packages
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';

// 4. Third-party packages
import axios from 'axios';

// 5. Internal — absolute paths (context, hooks, services)
import { useToast } from '../context/ToastContext';
import { useWordSearch } from '../hooks/useWordSearch';

// 6. Internal — components
import SearchBar from '../components/SearchBar';

// 7. Internal — types and constants
import type { DictionaryEntry } from '../types/dictionary';
import { Colors, Spacing } from '../constants/theme';
```

---

## 15. Performance Rules

- **FlatList over ScrollView** for any list that could grow (definition list, history list). Always provide `keyExtractor`.
- **Memoize stable callbacks** with `useCallback` when passing handlers to child components, to prevent unnecessary re-renders.
- **Avoid anonymous functions in JSX** for handlers on repeated items (e.g., inside a FlatList `renderItem`).
- **Image-free app** — no `<Image>` components needed. All visuals are drawn with View/Text/SVG.
- **Audio cleanup** — always call `unloadAudio()` in `useEffect` return (cleanup function). Audio resources are native and do not garbage-collect automatically.
- **AsyncStorage** — never call it inside a render. Always inside `useEffect` or event handlers.

---

## 16. Audio Playback Rules

1. Request audio session before first play (only needs to happen once):
   ```ts
   await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
   ```
   Call this in `App.tsx` on mount, not inside the audio service.

2. Only one audio instance plays at a time — `stopAudio()` is called before every `playAudio()`.

3. If `phonetics` array has multiple entries, use the first one where `audio` is a non-empty string:
   ```ts
   const audioUrl = entry.phonetics.find(p => p.audio && p.audio.trim() !== '')?.audio;
   ```

4. If no `audioUrl` is found after searching all phonetics, hide the `AudioButton` entirely — do not render a disabled button.

5. Handle HTTPS only — the Free Dictionary API returns `https://` audio URLs. If any URL comes back as `http://`, upgrade it to `https://` before loading.

---

## 17. API Response Parsing Helpers

Define these in `src/services/dictionaryApi.ts` or a `src/utils/parseResponse.ts` file.

```ts
// Get the primary phonetic text to display
export function getPrimaryPhonetic(entry: DictionaryEntry): string {
  return entry.phonetic
    ?? entry.phonetics.find(p => p.text)?.text
    ?? '';
}

// Get the best audio URL (first non-empty https audio)
export function getAudioUrl(entry: DictionaryEntry): string | null {
  const url = entry.phonetics.find(p => p.audio?.trim())?.audio ?? null;
  if (!url) return null;
  return url.startsWith('http://') ? url.replace('http://', 'https://') : url;
}

// Get all meanings safely
export function getMeanings(entry: DictionaryEntry): Meaning[] {
  return entry.meanings ?? [];
}

// Get definitions for a meaning safely
export function getDefinitions(meaning: Meaning): Definition[] {
  return meaning.definitions ?? [];
}
```

Always use these helpers in components — never access `entry.phonetics[0].audio` directly without null-checking.

---

## 18. What NOT to Do

| Anti-pattern                                      | Why                                              | Do this instead                          |
|---------------------------------------------------|--------------------------------------------------|------------------------------------------|
| `console.log` left in production code             | Leaks info, hurts performance                    | Remove before commit; use `__DEV__` guard |
| `entry.phonetics[0].audio` without optional chain | API may return empty phonetics array             | Use `getAudioUrl(entry)` helper          |
| Storing raw axios errors in state                 | Leaks implementation details to the UI           | Store `AppError` (typed, classified)     |
| Calling AsyncStorage in render                    | Async in render causes state loops               | Call in `useEffect` or event handlers    |
| Importing from `../../../constants/theme`         | Fragile deep relative paths                      | Configure path aliases in `tsconfig.json`|
| Hardcoded color strings in components             | Breaks dark mode, inconsistent palette           | Always use `Colors.*` from `theme.ts`    |
| Using `any` as a type                             | Defeats TypeScript's purpose entirely            | Use proper types or `unknown`            |
| `TouchableOpacity` without `activeOpacity`        | Default (0.2) is too aggressive on dark bg       | Always set `activeOpacity={0.75}`        |
| Navigation without `navigation.navigate` type     | Missing params type causes runtime errors         | Declare `RootStackParamList` type        |

---

## 19. Navigation Types

Define the full param list to get type-safe navigation across the app:

```ts
// src/navigation/types.ts

export type RootDrawerParamList = {
  Search:     undefined;
  WordDetail: { word: string };
  History:    undefined;   // drawer screen
};

// Usage in screens:
import type { DrawerScreenProps } from '@react-navigation/drawer';
type Props = DrawerScreenProps<RootDrawerParamList, 'WordDetail'>;
```

---

## 20. Environment & Build Checklist

Before submitting or building for production:

- [ ] `npx tsc --noEmit` passes with zero errors
- [ ] `npx eslint src/ --ext .ts,.tsx` passes with zero warnings
- [ ] All `console.log` statements removed (or wrapped in `if (__DEV__)`)
- [ ] `app.json` has correct `name`, `slug`, `version`, `splash.backgroundColor: "#1C1917"`
- [ ] Splash assets exist at all required paths and sizes (see DESIGN.md §12.7)
- [ ] `Audio.setAudioModeAsync({ playsInSilentModeIOS: true })` called on app mount
- [ ] `expo-splash-screen` `preventAutoHideAsync()` called before font loading
- [ ] All `useEffect` hooks with subscriptions/audio return a cleanup function
- [ ] Tested on both Android (emulator) and iOS (simulator) via `npx expo start`
- [ ] Tested with airplane mode on — network error state displays correctly
- [ ] Tested with an invalid word (e.g. "xyzqwerty") — 404 error state displays correctly
- [ ] Tested with empty input — inline validation message appears (no toast)
- [ ] History deduplication verified — re-searching a word moves it to top, not duplicated
- [ ] Drawer opens and closes correctly on both platforms
- [ ] Audio plays, pauses, and cleans up without crashing on both platforms

---

## 21. Dependency Reference

```json
{
  "dependencies": {
    "expo":                                "~51.0.0",
    "expo-av":                             "~14.0.0",
    "expo-font":                           "~12.0.0",
    "expo-haptics":                        "~13.0.0",
    "expo-splash-screen":                  "~0.27.0",
    "@expo-google-fonts/playfair-display": "*",
    "@react-native-async-storage/async-storage": "^1.23.1",
    "@react-navigation/native":            "^6.1.17",
    "@react-navigation/drawer":            "^6.6.15",
    "react-native-gesture-handler":        "~2.16.1",
    "react-native-reanimated":             "~3.10.1",
    "react-native-safe-area-context":      "4.10.5",
    "react-native-screens":                "3.31.1",
    "axios":                               "^1.7.2",
    "react":                               "18.2.0",
    "react-native":                        "0.74.2"
  }
}
```

---

*End of AGENT.md*