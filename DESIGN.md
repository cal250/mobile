# DESIGN.md — LexiTech Dictionary Mobile App
> UI/UX Specification · React Native + Expo · Cross-Platform (Android & iOS)

---

## 1. Design Philosophy

The LexiTech Dictionary App follows a **refined dark-ink editorial aesthetic** — inspired by premium physical dictionaries and modern reading apps. The experience should feel like holding a beautifully typeset book in your hands, with the power of instant lookup.

**Core principles:**
- **Clarity first** — every word, definition, and phonetic is scannable in seconds
- **Ink on paper** — rich off-white backgrounds with deep ink tones, not sterile white
- **Purposeful motion** — transitions and feedback reinforce meaning, never decorate
- **Touch-native** — tap targets are generous, haptic feedback on key actions
- **Graceful failure** — errors look designed, not broken

---

## 2. Design Tokens

### 2.1 Color Palette

```ts
// src/constants/theme.ts

export const Colors = {
  // --- Backgrounds ---
  bg: {
    primary:   '#F5F0E8',   // Warm off-white (paper)
    secondary: '#EDE8DE',   // Slightly darker paper (cards, drawer)
    elevated:  '#FFFFFF',   // Pure white (modals, popovers)
    dark:      '#1C1917',   // Near-black for headers
    overlay:   'rgba(28, 25, 23, 0.55)', // Modal scrims
  },

  // --- Ink (text & icons) ---
  ink: {
    primary:   '#1C1917',   // Deep ink black
    secondary: '#57534E',   // Warm grey (secondary text)
    tertiary:  '#A8A29E',   // Muted (placeholders, subtitles)
    inverted:  '#F5F0E8',   // Text on dark backgrounds
  },

  // --- Brand Accent ---
  accent: {
    primary:   '#C2410C',   // Burnt orange — search button, active states
    light:     '#FED7AA',   // Pale orange — accent backgrounds
    dark:      '#9A3412',   // Deep orange — pressed states
  },

  // --- Semantic ---
  success:   '#15803D',
  successBg: '#DCFCE7',
  error:     '#DC2626',
  errorBg:   '#FEE2E2',
  warning:   '#B45309',
  warningBg: '#FEF3C7',
  info:      '#1D4ED8',
  infoBg:    '#DBEAFE',

  // --- Borders & Dividers ---
  border: {
    light:   '#E7E2D9',   // Default card borders
    medium:  '#C9C4BB',   // Emphasized borders
    dark:    '#78716C',   // Strong borders (focused inputs)
    accent:  '#C2410C',   // Accent borders (focused search)
  },

  // --- Audio Button ---
  audio: {
    idle:    '#C2410C',
    playing: '#15803D',
    bg:      '#FED7AA',
  },

  // --- Toast / Notification ---
  toast: {
    success: '#14532D',
    error:   '#7F1D1D',
    info:    '#1E3A5F',
  },
};
```

### 2.2 Typography

```ts
export const Typography = {
  // Headings — use a serif display font for the "book" feel
  // Install: expo install @expo-google-fonts/playfair-display
  family: {
    display: 'PlayfairDisplay_700Bold',   // Word title, screen headings
    displayItalic: 'PlayfairDisplay_700BoldItalic',
    body: 'PlayfairDisplay_400Regular',   // Definitions, body copy
    sans: 'System',                       // UI chrome, buttons, labels
  },

  size: {
    wordTitle:    40,   // Main searched word
    phonetic:     18,   // /fəˈnɛtɪk/
    sectionHead:  15,   // "noun", "verb" part-of-speech pills
    body:         16,   // Definitions
    bodySmall:    14,   // Examples (italic)
    label:        13,   // Input labels, metadata
    caption:      12,   // Toast messages, timestamps
    button:       15,   // Button text
  },

  lineHeight: {
    tight:  1.25,
    normal: 1.55,
    relaxed: 1.75,
  },

  weight: {
    regular: '400',
    medium:  '500',
    bold:    '700',
  },
};
```

### 2.3 Spacing Scale

```ts
export const Spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  base: 16,
  lg:  20,
  xl:  24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
};
```

### 2.4 Border Radius

```ts
export const Radius = {
  sm:   6,
  md:   10,
  lg:   16,
  xl:   24,
  full: 9999,
};
```

### 2.5 Shadows

```ts
// React Native shadow utility
export const Shadows = {
  sm: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 5,
  },
  lg: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 10,
  },
};
```

---

## 3. Global UI Patterns

### 3.1 Interaction States

Every interactive element must implement all four states:

| State     | Visual Change                                                    |
|-----------|------------------------------------------------------------------|
| **Default**   | Base style as defined per component                          |
| **Hovered**   | N/A on mobile (skip — no cursor)                             |
| **Pressed**   | `scale(0.97)` + background darkens by ~8% + haptic feedback  |
| **Focused**   | `border-color: Colors.border.accent` + subtle glow ring      |
| **Disabled**  | `opacity: 0.4` + `cursor: not-allowed`                       |
| **Loading**   | Replaced by spinner or shimmer — never disable without indicator |

```ts
// Reusable Animated.Value for press scale
const scaleAnim = useRef(new Animated.Value(1)).current;

const handlePressIn = () => {
  Animated.spring(scaleAnim, {
    toValue: 0.97,
    useNativeDriver: true,
    speed: 50,
  }).start();
};

const handlePressOut = () => {
  Animated.spring(scaleAnim, {
    toValue: 1,
    useNativeDriver: true,
    speed: 30,
  }).start();
};
```

### 3.2 Haptic Feedback

Use `expo-haptics` on all primary interactions:

```ts
import * as Haptics from 'expo-haptics';

// Search submit → ImpactMedium
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

// History item tap → ImpactLight
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

// Audio play → NotificationSuccess
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

// Error → NotificationError
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
```

### 3.3 Screen Transitions

Configure React Navigation with custom transitions:

```ts
// navigation/DrawerNavigator.tsx
const slideFromRight: StackNavigationOptions = {
  animation: 'slide_from_right',
  animationDuration: 280,
};

// Drawer config
drawerStyle: {
  backgroundColor: Colors.bg.secondary,
  width: 300,
},
overlayColor: Colors.bg.overlay,
```

### 3.4 Skeleton / Shimmer Loading

Replace ActivityIndicator with a shimmer skeleton during API loads:

```
┌─────────────────────────────────────┐
│  ████████████ (shimmer, 40px)       │ ← word title skeleton
│  ██████ (18px)                      │ ← phonetic skeleton
│                                     │
│  ████ (pill, 15px)                  │ ← POS tag skeleton
│  ████████████████████████ (16px)    │ ← definition line 1
│  ████████████████████ (16px)        │ ← definition line 2
│  ████████████████ (14px)            │ ← example skeleton
└─────────────────────────────────────┘
```

Animate using `Animated.loop` + `Animated.sequence` cycling opacity 0.4 → 1 → 0.4 at 900ms per cycle.

---

## 4. Screen Specifications

---

### 4.1 Search Screen

**Route:** `Search`  
**Background:** `Colors.bg.primary` (warm off-white)

#### Layout (top to bottom)

```
┌─────────────────────────────────────┐
│  ░░░░░░░░ STATUS BAR ░░░░░░░░░░░░  │
├─────────────────────────────────────┤
│                                     │
│   ≡   LexiTech Dictionary      [★]  │  ← Header (dark bg)
│                                     │
├─────────────────────────────────────┤
│                                     │
│   ┌───────────────────────────────┐ │
│   │ 🔍  Search for a word...      │ │  ← SearchBar
│   └───────────────────────────────┘ │
│              [SEARCH]               │  ← Search Button
│                                     │
│   ─────── Recent Words ─────────── │  ← Recent chips (if history)
│   [apple ×]  [bank ×]  [run ×]     │
│                                     │
│                                     │
│                                     │
│         🔤                          │  ← Empty state illustration
│   Start by searching for a word     │
│   Tap the search bar above          │
│                                     │
└─────────────────────────────────────┘
```

#### Header Component

```ts
// Height: 60px (safe area excluded)
// Background: Colors.bg.dark
// Left: Hamburger menu icon (drawer trigger) — 44×44px tap target
// Center: "LexiTech" in PlayfairDisplay Bold, 22px, Colors.ink.inverted
// Right: Optional bookmark icon — 44×44px tap target
```

#### SearchBar Component

```ts
// Container
borderRadius: Radius.lg,
backgroundColor: Colors.bg.elevated,
borderWidth: 1.5,
borderColor: Colors.border.light,  // default
// On focus:
borderColor: Colors.border.accent,
// Shadow: Shadows.sm (default) → Shadows.md (focused)

// Internal layout (horizontal, centered)
paddingHorizontal: Spacing.base,
height: 52,

// Leading icon
<Ionicons name="search-outline" size={20} color={Colors.ink.tertiary} />
// Changes to Colors.ink.primary on focus

// TextInput
fontSize: Typography.size.body,
color: Colors.ink.primary,
placeholderTextColor: Colors.ink.tertiary,
placeholder: "Search for a word..."
autoCapitalize: "none"
autoCorrect: false
returnKeyType: "search"

// Trailing clear button (only visible when text.length > 0)
// Icon: "close-circle" from Ionicons
// Color: Colors.ink.tertiary
// Tap: clears input + refocuses
// Animated: FadeIn/FadeOut (200ms) on text presence
```

**Focus transition animation:**
```
border: light → accent (150ms ease)
shadow: sm → md (150ms ease)
search icon color: tertiary → primary (150ms)
```

#### Search Button

```ts
// Full-width minus Spacing.base padding on each side
// Height: 50px
// BorderRadius: Radius.lg
// Background: Colors.accent.primary
// Pressed state: Colors.accent.dark + scale(0.97)
// Text: "SEARCH" — sans, 15px, bold, Colors.ink.inverted, letter-spacing: 1.5

// Loading state (replaces text):
<ActivityIndicator size="small" color={Colors.ink.inverted} />

// Disabled (empty input):
opacity: 0.45
```

#### Recent Words Chips

```ts
// Section label: "Recent" — 12px, tertiary, uppercase, letter-spacing: 1
// Horizontal ScrollView, no scroll indicator
// Each chip:
  height: 32,
  paddingHorizontal: Spacing.md,
  borderRadius: Radius.full,
  backgroundColor: Colors.bg.secondary,
  borderWidth: 1,
  borderColor: Colors.border.light,
  // Layout: word text + × icon
  // Text: 13px, Colors.ink.secondary
  // × Icon: 14px, Colors.ink.tertiary
  // Tap word area → trigger search
  // Tap × → remove from recent chips (but keep in full history)
  // Pressed: backgroundColor → Colors.accent.light
```

#### Empty State

```ts
// Centered vertically in remaining space
// Icon: large book/search illustration (use SVG or Lottie)
// Title: "Discover Any Word" — PlayfairDisplay Bold, 22px, ink.secondary
// Subtitle: "Type a word above to see its meaning,\npronunciation, and examples."
//   — 15px, ink.tertiary, center aligned, lineHeight: 1.6
```

---

### 4.2 Word Detail Screen

**Route:** `WordDetail`  
**Background:** `Colors.bg.primary`

#### Layout

```
┌─────────────────────────────────────┐
│  ░░░░░░░░ STATUS BAR ░░░░░░░░░░░░  │
├─────────────────────────────────────┤
│  ←  back    LexiTech          [★]   │  ← Header
├─────────────────────────────────────┤
│                                     │
│   serendipity                       │  ← Word (40px display)
│   /ˌsɛr.ənˈdɪp.ɪ.ti/  [🔊]        │  ← Phonetic + Audio button
│                                     │
│  ─────────────────────────────────  │  ← divider
│                                     │
│   [noun]                            │  ← POS pill
│                                     │
│   1. The occurrence of events by    │  ← Definition
│      chance in a happy or           │
│      beneficial way.                │
│                                     │
│      "a fortunate stroke of         │  ← Example (quoted, italic)
│       serendipity"                  │
│                                     │
│   ─────────────────────────────────│
│   [verb]                            │  ← Next POS section
│   ...                               │
│                                     │
└─────────────────────────────────────┘
```

#### Word Title

```ts
fontSize: Typography.size.wordTitle,      // 40px
fontFamily: Typography.family.display,    // Playfair Bold
color: Colors.ink.primary,
marginTop: Spacing.xl,
marginBottom: Spacing.sm,
// Animate: FadeIn + translateY(12 → 0) on mount, 350ms ease-out
```

#### Phonetic Row

```ts
// Horizontal layout: phonetic text + audio button
// Phonetic text:
  fontSize: Typography.size.phonetic,     // 18px
  fontFamily: Typography.family.body,
  color: Colors.ink.secondary,
  fontStyle: 'italic',

// Audio button — circular icon button
  width: 36, height: 36,
  borderRadius: Radius.full,
  backgroundColor: Colors.audio.bg,
  // Icon: Ionicons "volume-high-outline" → "pause" when playing
  // Color: Colors.audio.idle → Colors.audio.playing
  // On press: haptic NotificationSuccess + play audio
  // Playing state: pulsing animation (scale 1 → 1.08 → 1, 600ms loop)
  // No audio available: hide button entirely (do not disable — remove)
```

#### Part-of-Speech Pill

```ts
// Inline tag, left-aligned
alignSelf: 'flex-start',
paddingHorizontal: Spacing.md,
paddingVertical: Spacing.xs,
borderRadius: Radius.full,
borderWidth: 1,

// Color by POS:
noun:      { bg: '#DBEAFE', border: '#93C5FD', text: '#1E40AF' },
verb:      { bg: '#D1FAE5', border: '#6EE7B7', text: '#065F46' },
adjective: { bg: '#FEF3C7', border: '#FCD34D', text: '#92400E' },
adverb:    { bg: '#F3E8FF', border: '#C4B5FD', text: '#5B21B6' },
default:   { bg: '#F1EFE8', border: '#C9C4BB', text: '#57534E' },

fontSize: Typography.size.sectionHead,   // 15px
fontFamily: Typography.family.sans,
fontWeight: '600',
letterSpacing: 0.5,
textTransform: 'lowercase',
```

#### Definition Item

```ts
// Numbered list item
// Number: 15px, Colors.accent.primary, bold
// Definition text: 16px, PlayfairDisplay Regular, ink.primary, lineHeight 1.6

// Example sentence (when present):
//   → Indented 16px from definition left edge
//   → Wrapped in " ... " quotation marks
//   → fontStyle: italic
//   → color: Colors.ink.secondary
//   → fontSize: 14px
//   → borderLeft: 3px solid Colors.border.light
//   → paddingLeft: 12px
//   → marginTop: 8px
```

#### Section Divider

```ts
// Between meaning groups
height: 1,
backgroundColor: Colors.border.light,
marginVertical: Spacing.xl,
```

#### Scroll behavior

```ts
// Uses ScrollView with bounces: true (iOS) / overScrollMode: "always" (Android)
// ContentContainerStyle: paddingBottom: 80 (space for any FAB)
// Animate each meaning group: FadeIn + translateY staggered by 80ms per group
```

---

### 4.3 History Screen (Drawer Content)

**Background:** `Colors.bg.secondary`

#### Layout

```
┌────────────────────────────┐
│                            │
│   LexiTech Dictionary      │  ← App brand area
│   Your search history      │
│                            │
│   ─────────────────────   │
│                            │
│   🕐  HISTORY              │  ← Section label
│                            │
│  ┌────────────────────┐   │
│  │  serendipity    →  │   │  ← History item
│  └────────────────────┘   │
│  ┌────────────────────┐   │
│  │  ephemeral      →  │   │
│  └────────────────────┘   │
│  ...                       │
│                            │
│   ─────────────────────   │
│   [🗑 Clear History]       │  ← Danger action at bottom
└────────────────────────────┘
```

#### Drawer Header

```ts
height: 120,
backgroundColor: Colors.bg.dark,
justifyContent: 'flex-end',
padding: Spacing.base,

// App name: PlayfairDisplay Bold, 20px, ink.inverted
// Subtitle: "Your search history" — 13px, rgba(245,240,232,0.6)
```

#### History Item

```ts
// Row: word text + arrow icon
paddingHorizontal: Spacing.base,
paddingVertical: Spacing.md,    // 12px — generous tap target
backgroundColor: Colors.bg.secondary,
borderBottomWidth: 0.5,
borderBottomColor: Colors.border.light,

// Word text: 16px, PlayfairDisplay Regular, ink.primary
// Arrow: Ionicons "chevron-forward", 16px, ink.tertiary

// Pressed state:
backgroundColor: Colors.accent.light,
// translateX: 2px → tactile "push" feel

// Empty state (no history):
// Centered: "No searches yet" — ink.tertiary, 14px, italic
```

#### Clear History Button

```ts
// Bottom of drawer
marginTop: 'auto',
paddingHorizontal: Spacing.base,
paddingVertical: Spacing.base,
borderTopWidth: 0.5,
borderTopColor: Colors.border.light,

// Icon: Ionicons "trash-outline", 16px, Colors.error
// Text: "Clear History" — 14px, Colors.error
// Tap: show confirmation Alert before clearing
```

---

## 5. Component Library

### 5.1 Toast Notification

Appears at top of screen, slides down from above. Auto-dismisses after 3 seconds. No library needed — build with Animated.

```ts
// Position: absolute top (below status bar)
// Width: screen width - 32px padding
// BorderRadius: Radius.lg
// Padding: Spacing.base
// Shadow: Shadows.md

// Variants:
success: { bg: Colors.successBg, border: Colors.success, icon: 'checkmark-circle', text: Colors.success }
error:   { bg: Colors.errorBg,   border: Colors.error,   icon: 'alert-circle',     text: Colors.error }
info:    { bg: Colors.infoBg,    border: Colors.info,    icon: 'information-circle',text: Colors.info }

// Animation:
// Mount: translateY(-80) → 0, 320ms, spring(tension: 100)
// Dismiss: translateY(0) → -80 + opacity 1 → 0, 250ms ease-in
```

**Toast messages for each state:**

| Event                     | Type    | Message                                  |
|---------------------------|---------|------------------------------------------|
| Word found                | success | "Loaded: {word}"                         |
| Word not found            | error   | "'{word}' not found in the dictionary"   |
| Network error             | error   | "No connection. Check your internet."    |
| Added to history          | info    | "'{word}' saved to history"              |
| History cleared           | info    | "Search history cleared"                 |
| Audio unavailable         | info    | "No pronunciation available"             |
| Audio error               | error   | "Couldn't play audio"                    |

### 5.2 Loading Skeleton

```ts
// SkeletonBox component
// Props: width, height, borderRadius, style
// Renders an Animated.View cycling opacity 0.35 → 0.85 → 0.35 in 900ms loop
// Color: Colors.border.medium
```

### 5.3 Error State Component

Full-screen centered error (replaces content area, not the header):

```ts
// Icon: Ionicons "alert-circle-outline", 52px, Colors.error
// Title: "Word not found" — PlayfairDisplay Bold, 22px, ink.primary
// Message (contextual): 15px, ink.secondary, centered, lineHeight 1.6
// Retry button: ghost style, border: accent, text: accent, 44px height

// Layout:
alignItems: 'center',
justifyContent: 'center',
paddingHorizontal: Spacing['3xl'],
gap: Spacing.md,
```

**Error messages:**

| Code       | Title             | Message                                          |
|------------|-------------------|--------------------------------------------------|
| 404        | Word not found    | "We couldn't find '{word}'. Check the spelling." |
| Network    | No connection     | "You appear to be offline. Try again when connected." |
| Unknown    | Something went wrong | "An unexpected error occurred. Please retry."  |

### 5.4 Audio Button States

```
[🔊]  Idle     — accent bg, "volume-high-outline" icon
[⏸]  Playing  — green bg, "pause" icon, pulsing ring animation
[✕]  Error    — error bg, "volume-mute-outline" icon, shown briefly before hiding
```

Pulsing ring animation when playing:
```ts
// Absolutely positioned ring behind button
// scale: 1 → 1.5, opacity: 0.6 → 0 loop, 1200ms ease-out
```

---

## 6. Navigation Design

### 6.1 Drawer

```ts
// Width: 300px (≈ 78% of 390px phone width)
// Open via: hamburger icon OR swipe right from left edge
// Close via: tap overlay OR swipe left
// Overlay: Colors.bg.overlay with blur (iOS: BlurView, Android: overlay only)

// Open animation: drawer slides in from left, 280ms, ease-out cubic
// Overlay: opacity 0 → 0.55, same duration
```

### 6.2 Back Navigation

Always show a back arrow on `WordDetail` screen. Tapping navigates to `Search` with a slide-from-right reverse. The searched word persists in the SearchBar on return.

---

## 7. Animations Summary

| Element                  | Animation                                    | Duration |
|--------------------------|----------------------------------------------|----------|
| Screen mount             | FadeIn + translateY(16→0)                    | 350ms    |
| Word title entry         | FadeIn + translateY(12→0)                    | 350ms    |
| Meaning groups stagger   | FadeIn, each +80ms delay                     | 300ms    |
| Search button press      | scale 1→0.97→1                               | 150ms    |
| Audio button playing     | scale pulse 1→1.08→1 loop                    | 600ms    |
| Audio ripple ring        | scale 1→1.5, opacity 0.6→0 loop             | 1200ms   |
| Toast slide in           | translateY -80→0, spring                     | 320ms    |
| Toast slide out          | translateY 0→-80 + fade                      | 250ms    |
| SearchBar focus          | border + shadow transition                   | 150ms    |
| History item press       | translateX 0→2                               | 100ms    |
| Drawer open              | translateX -300→0                            | 280ms    |
| Recent chip remove       | scaleX 1→0, opacity 1→0                     | 200ms    |
| Skeleton shimmer         | opacity 0.35→0.85→0.35 loop                 | 900ms    |

---

## 8. Accessibility

- All tap targets minimum **44×44px**
- `accessibilityLabel` on all icon-only buttons  
  - Hamburger: `"Open menu"`  
  - Audio: `"Play pronunciation"` / `"Pause pronunciation"`  
  - Back: `"Go back"`  
  - Clear chip: `"Remove {word} from recent"`
- `accessibilityRole="button"` on all pressable elements
- `accessibilityHint` on SearchBar: `"Double tap to enter a word to search"`
- Dynamic Type respected — use `sp` (scale-independent pixels) for all font sizes
- Audio playback controlled by `AccessibilityInfo.isReduceMotionEnabled` — skip animations if enabled

---

## 9. Dark Mode (Optional Enhancement)

Define a parallel palette in `theme.ts`:

```ts
export const DarkColors = {
  bg: {
    primary:   '#1C1917',
    secondary: '#292524',
    elevated:  '#3C3836',
    dark:      '#111110',
  },
  ink: {
    primary:   '#F5F0E8',
    secondary: '#A8A29E',
    tertiary:  '#78716C',
    inverted:  '#1C1917',
  },
  accent: {
    primary:   '#EA580C',
    light:     '#431407',
    dark:      '#F97316',
  },
  border: {
    light:   '#3C3836',
    medium:  '#57534E',
    dark:    '#78716C',
    accent:  '#EA580C',
  },
};
```

Use `useColorScheme()` from React Native to switch between `Colors` and `DarkColors`.

---

## 10. File Structure for UI

```
src/
  constants/
    theme.ts          ← Colors, Typography, Spacing, Radius, Shadows
  components/
    SearchBar.tsx
    SearchButton.tsx
    WordTitle.tsx
    PhoneticRow.tsx
    AudioButton.tsx
    POSPill.tsx
    DefinitionItem.tsx
    HistoryItem.tsx
    ErrorState.tsx
    SkeletonLoader.tsx
    Toast.tsx         ← Global toast, rendered via context
    SectionDivider.tsx
  screens/
    SearchScreen.tsx
    WordDetailScreen.tsx
  navigation/
    DrawerNavigator.tsx
    HistoryScreen.tsx
  context/
    ToastContext.tsx   ← useToast() hook for global notifications
```

---

## 11. Dependencies for UI

```bash
npx expo install @expo-google-fonts/playfair-display
npx expo install expo-font
npx expo install expo-haptics
npx expo install expo-av
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-safe-area-context
npx expo install react-native-gesture-handler
npx expo install react-native-reanimated
npx expo install @react-navigation/native @react-navigation/drawer
npm install axios
```

---

## 12. Splash Screen

The splash screen is the very first impression of LexiTech. It should feel like opening a premium hardcover dictionary — dark, authoritative, warm — while communicating the app is loading and ready.

---

### 12.1 Visual Design

```
┌──────────────────────────┐
│                          │
│   · · ·          (dots)  │  ← decorative top-right accent
│                          │
│                          │
│        ┌────────┐        │
│        │   Lx   │        │  ← Logo icon (burnt orange square)
│        └────────┘        │
│          ~ ~ ~           │  ← subtle pulsing ring around icon
│                          │
│        LexiTech          │  ← App name (Playfair Bold, 28sp)
│          ————            │  ← accent divider line (burnt orange)
│        Dictionary        │  ← tagline (Playfair Italic, 14sp)
│                          │
│                          │
│                          │
│      ━━━━━━━━━━          │  ← progress bar (thin, 80px wide)
│          v1.0.0          │  ← version (10sp, very muted)
└──────────────────────────┘
```

**Background:** `#1C1917` — deep warm near-black (matches `Colors.bg.dark`)

**Decorative elements (do not distract, only add depth):**
- Two large translucent radial glow circles (burnt orange, `rgba(194,65,12,0.12)`) — top-left and bottom-right corners, animating shimmer at 4s
- Two subtle curved SVG path lines running across the screen at y≈25% and y≈75%, animated drawing-in on mount
- Three small burnt-orange dots top-right corner (opacity: 0.5 / 0.3 / 0.15)

---

### 12.2 Logo Icon

```ts
// Container
width:  72,
height: 72,
borderRadius: 20,          // Rounded square — not a circle
backgroundColor: '#C2410C', // Burnt orange brand accent

// Lettermark inside
text: 'Lx',
fontFamily: 'PlayfairDisplay_700Bold',
fontSize: 32,
color: '#F5F0E8',           // Warm off-white
letterSpacing: -1,

// Outer ring (animated pulse)
// Absolutely positioned, inset: -6px all sides
// Border: 1.5px solid rgba(194,65,12,0.3)
// borderRadius: 26px
// Animation: scale 1→1.12→1 + opacity 0.6→1→0.6, loop 2.4s ease-in-out
// Delay: 1s (starts after logo has settled)
```

---

### 12.3 Typography Stack

```ts
// App name
fontFamily:  'PlayfairDisplay_700Bold',
fontSize:    22,             // sp (scale-independent pixels)
color:       '#F5F0E8',
letterSpacing: 0.5,

// Accent divider line (between name and tagline)
width:  32,
height: 1.5,
backgroundColor: '#C2410C',
borderRadius: 2,
marginVertical: 6,

// Tagline
fontFamily:  'PlayfairDisplay_400Italic',
fontSize:    13,
color:       'rgba(245,240,232,0.45)',  // very muted
letterSpacing: 0.8,
```

---

### 12.4 Progress Bar

The progress bar replaces a traditional spinner — it feels premium and editorial.

```ts
// Track
width:           80,
height:          2,
backgroundColor: 'rgba(245,240,232,0.10)',
borderRadius:    2,
position:        'absolute',
bottom:          52,

// Fill (animated)
backgroundColor: '#C2410C',
borderRadius:    2,
// Width animation keyframes:
//   0%   → 0%
//   60%  → 70%   (fast initial fill, simulates startup tasks)
//   80%  → 85%   (slight pause — feels like waiting on the API)
//   100% → 100%  (completes just before screen transition)
// Duration: 1.6s ease-in-out, delay 1.4s
```

---

### 12.5 Mount Animation Sequence

All animations use `Animated.Value` or CSS `animation-delay` staggering:

| Element             | Animation                                | Delay   | Duration |
|---------------------|------------------------------------------|---------|----------|
| Logo icon           | scaleIn (0.82→1) + fadeIn, spring        | 200ms   | 700ms    |
| Pulse ring          | pulse loop starts                        | 1000ms  | 2400ms   |
| App name            | fadeUp (translateY 18→0 + opacity)       | 700ms   | 600ms    |
| Divider line        | fadeIn                                   | 1100ms  | 400ms    |
| Tagline             | fadeUp (translateY 18→0 + opacity)       | 900ms   | 600ms    |
| Progress bar        | fadeIn                                   | 1300ms  | 400ms    |
| Progress fill       | width 0→100%                             | 1400ms  | 1600ms   |
| Version text        | fadeIn                                   | 1300ms  | 400ms    |
| Decorative dots     | fadeIn                                   | 1500ms  | 600ms    |
| Curved path lines   | stroke-dashoffset draw-in                | 500ms   | 1800ms   |
| Background glows    | shimmer opacity loop                     | 0ms     | 4000ms   |

---

### 12.6 Exit / Transition

When fonts and any initial data are loaded, dismiss the splash with:

```ts
// Fade entire splash screen out while Search screen fades in beneath
Animated.parallel([
  Animated.timing(splashOpacity, {
    toValue: 0,
    duration: 400,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  }),
  Animated.timing(splashScale, {
    toValue: 1.04,   // subtle zoom-out feel
    duration: 400,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  }),
]).start(() => setSplashVisible(false));
```

Minimum display time: **2200ms** — even if fonts load instantly, hold the splash so it doesn't flash.

---

### 12.7 Expo Configuration (`app.json`)

Configure the native splash (shown before JS bundle loads) to match the in-app splash exactly:

```json
{
  "expo": {
    "splash": {
      "image":           "./assets/splash.png",
      "backgroundColor": "#1C1917",
      "resizeMode":      "contain"
    },
    "android": {
      "splash": {
        "image":                    "./assets/splash.png",
        "backgroundColor":          "#1C1917",
        "resizeMode":               "contain",
        "mdpi":   "./assets/splash-mdpi.png",
        "hdpi":   "./assets/splash-hdpi.png",
        "xhdpi":  "./assets/splash-xhdpi.png",
        "xxhdpi": "./assets/splash-xxhdpi.png",
        "xxxhdpi":"./assets/splash-xxxhdpi.png"
      }
    },
    "ios": {
      "splash": {
        "image":           "./assets/splash.png",
        "backgroundColor": "#1C1917",
        "resizeMode":      "contain",
        "tabletImage":     "./assets/splash-tablet.png"
      }
    }
  }
}
```

**Asset sizes to export:**

| Asset               | Size (px)       | Purpose                    |
|---------------------|-----------------|----------------------------|
| `splash.png`        | 1242 × 2688     | iOS universal               |
| `splash-mdpi.png`   | 320 × 480       | Android low density         |
| `splash-hdpi.png`   | 480 × 800       | Android medium density      |
| `splash-xhdpi.png`  | 720 × 1280      | Android high density        |
| `splash-xxhdpi.png` | 1080 × 1920     | Android extra-high          |
| `splash-xxxhdpi.png`| 1440 × 2560     | Android extra-extra-high    |
| `splash-tablet.png` | 2048 × 2732     | iPad Pro                    |

All assets use `backgroundColor: #1C1917`. The logo icon (`Lx` on burnt-orange square) is centered with generous padding (~20% margin from screen edges).

---

### 12.8 In-App Splash Screen Component

Use `expo-splash-screen` to keep the native splash until fonts are ready, then swap to the animated React Native component:

```ts
// App.tsx
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    'PlayfairDisplay_700Bold':       PlayfairDisplay_700Bold,
    'PlayfairDisplay_400Regular':    PlayfairDisplay_400Regular,
    'PlayfairDisplay_700BoldItalic': PlayfairDisplay_700BoldItalic,
    'PlayfairDisplay_400Italic':     PlayfairDisplay_400Italic,
  });
  const [showInAppSplash, setShowInAppSplash] = useState(true);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync(); // hide native splash
      // In-app animated splash takes over for another ~2.2s
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {showInAppSplash
        ? <AnimatedSplashScreen onFinish={() => setShowInAppSplash(false)} />
        : <AppNavigator />
      }
    </View>
  );
}
```

```ts
// screens/AnimatedSplashScreen.tsx
// Props: { onFinish: () => void }
// Renders the full dark animated splash
// Calls onFinish() after:
//   Math.max(progressBarDone, MIN_DISPLAY_TIME) = ~2200ms
// Wraps in StatusBar hidden during splash
```

---

### 12.9 Accessibility

```ts
// Hide splash content from screen readers — it is purely decorative
<View accessibilityElementsHidden={true} importantForAccessibility="no-hide-descendants">
  {/* entire splash content */}
</View>

// After transition completes, announce app readiness
AccessibilityInfo.announceForAccessibility('LexiTech Dictionary is ready');
```

Respect `AccessibilityInfo.isReduceMotionEnabled()` — if true, skip all animations and show/hide the splash immediately without the stagger sequence.

---

*End of DESIGN.md*