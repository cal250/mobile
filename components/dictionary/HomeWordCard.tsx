import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ContentTabs from '@/components/dictionary/ContentTabs';
import DefinitionCard from '@/components/dictionary/DefinitionCard';
import MeaningSelector from '@/components/dictionary/MeaningSelector';
import PhoneticAudioRow from '@/components/dictionary/PhoneticAudioRow';
import FadeInView from '@/components/feedback/FadeInView';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { AudioPlaybackState } from '@/hooks/useAudio';
import type { Definition, DictionaryEntry, Meaning } from '@/types/dictionary';
import { getPrimaryPhonetic } from '@/utils/dictionaryParsers';

interface HomeWordCardProps extends HomeWordCardData, HomeWordCardActions {}
interface HomeWordCardData {
  audioUrl?: string;
  body: string;
  definition: Definition | null;
  entry: DictionaryEntry;
  definitionCount: number;
  definitionIndex: number;
  audioState: AudioPlaybackState;
  isSaved: boolean;
  meaning?: Meaning;
  meaningIndex: number;
  meanings: Meaning[];
  tab: 'definition' | 'example';
}
interface HomeWordCardActions {
  onAudioPress: () => void;
  onAudioStop: () => void;
  onNextDefinition: () => void;
  showAudioStop: boolean;
  onMeaningSelect: (index: number) => void;
  onTabSelect: (tab: 'definition' | 'example') => void;
  onToggleSave: () => void;
}

export default function HomeWordCard(props: HomeWordCardProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <FadeInView style={styles.root}>
      <View style={styles.head}>
        <View style={styles.headCopy}>
          {props.meaning?.partOfSpeech ? (
            <Text style={[styles.pos, { color: palette.accent }]}>{props.meaning.partOfSpeech}</Text>
          ) : null}
          <Text style={[styles.word, { color: palette.primary }]}>{props.entry.word}</Text>
          <View style={[styles.accentLine, { backgroundColor: palette.highlight }]} />
        </View>
        <TouchableOpacity activeOpacity={0.6} hitSlop={12} onPress={props.onToggleSave}>
          <Ionicons
            color={props.isSaved ? palette.accent : palette.tertiary}
            name={props.isSaved ? 'bookmark' : 'bookmark-outline'}
            size={21}
          />
        </TouchableOpacity>
      </View>

      <PhoneticAudioRow
        audioAvailable={Boolean(props.audioUrl)}
        audioState={props.audioState}
        onAudioPress={props.onAudioPress}
        onAudioStop={props.onAudioStop}
        phonetic={getPrimaryPhonetic(props.entry)}
        showStop={props.showAudioStop}
      />

      {props.meanings.length > 1 ? (
        <MeaningSelector meanings={props.meanings} onSelect={props.onMeaningSelect} selectedIndex={props.meaningIndex} />
      ) : null}

      <ContentTabs
        hasExample={Boolean(props.definition?.example)}
        onSelect={props.onTabSelect}
        selected={props.tab}
      />

      <DefinitionCard
        body={props.body}
        count={props.definitionCount || 1}
        index={props.definitionIndex}
        onNext={props.onNextDefinition}
        showNext={props.definitionCount > 1}
        tab={props.tab}
      />
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  accentLine: { height: 2, marginTop: Spacing.md, width: 40 },
  head: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing['2xl'],
  },
  headCopy: { flex: 1, paddingRight: Spacing.md },
  pos: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.sectionHead,
    fontWeight: '600',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  root: { gap: Spacing.lg },
  word: {
    fontFamily: Typography.family.display,
    fontSize: Typography.size.wordTitle,
    letterSpacing: -0.8,
    lineHeight: Typography.size.wordTitle * Typography.lineHeight.tight,
    marginTop: Spacing.sm,
  },
});
