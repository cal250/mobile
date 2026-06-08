import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ContentTabs from '@/components/dictionary/ContentTabs';
import CardDots from '@/components/dictionary/CardDots';
import DefinitionCard from '@/components/dictionary/DefinitionCard';
import MeaningSelector from '@/components/dictionary/MeaningSelector';
import PhoneticAudioRow from '@/components/dictionary/PhoneticAudioRow';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Definition, DictionaryEntry, Meaning } from '@/types/dictionary';
import { getPrimaryPhonetic } from '@/utils/dictionaryParsers';
interface HomeWordCardProps extends HomeWordCardData, HomeWordCardActions {}
interface HomeWordCardData {
  audioUrl?: string; body: string; definition: Definition | null; entry: DictionaryEntry;
  definitionCount: number; definitionIndex: number; isPlaying: boolean; isSaved: boolean;
  meaning?: Meaning; meaningIndex: number; meanings: Meaning[]; tab: 'definition' | 'example';
}
interface HomeWordCardActions {
  onAudioPress: () => void; onNextDefinition: () => void;
  onMeaningSelect: (index: number) => void;
  onTabSelect: (tab: 'definition' | 'example') => void;
  onToggleSave: () => void;
}

export default function HomeWordCard(props: HomeWordCardProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  return (
    <View style={styles.detail}>
      <View style={styles.titleRow}><Text style={[styles.word, { color: palette.primary }]}>{props.entry.word}</Text><Text style={styles.pos}> ({props.meaning?.partOfSpeech ?? 'word'})</Text><TouchableOpacity onPress={props.onToggleSave} style={styles.heart}><Ionicons color={palette.primary} name={props.isSaved ? 'bookmark' : 'bookmark-outline'} size={23} /></TouchableOpacity></View>
      <PhoneticAudioRow audioAvailable={Boolean(props.audioUrl)} isPlaying={props.isPlaying}
        onAudioPress={props.onAudioPress} phonetic={getPrimaryPhonetic(props.entry)} />
      <MeaningSelector meanings={props.meanings} onSelect={props.onMeaningSelect} selectedIndex={props.meaningIndex} />
      <ContentTabs hasExample={Boolean(props.definition?.example)} onSelect={props.onTabSelect} selected={props.tab} />
      <DefinitionCard body={props.body} count={props.definitionCount || 1} index={props.definitionIndex}
        onNext={props.onNextDefinition} showNext={props.definitionCount > 1} />
      <CardDots count={props.definitionCount} index={props.definitionIndex} />
    </View>
  );
}
const styles = StyleSheet.create({
  detail: { marginTop: Spacing.xl },
  heart: { marginLeft: 'auto' },
  pos: { color: Colors.ink.tertiary, fontFamily: Typography.family.sans, fontSize: 14 },
  titleRow: { alignItems: 'center', flexDirection: 'row', marginTop: Spacing.base },
  word: { fontFamily: Typography.family.display, fontSize: 30 },
});
