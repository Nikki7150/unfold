import { FlatList, Text, View, StyleSheet, Alert, Pressable, ScrollView, LayoutAnimation } from 'react-native';
import { useArticleStore } from '@/store/useArticleStore';
import { formatDistanceToNow} from 'date-fns';
import * as WebBrowser from 'expo-web-browser';
import { Article } from '@/types/article';

import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useOpenArticle } from '@/hooks/useOpenArticle';
import { ArticleCard } from '@/components/article-card';
import { ThemedText } from '@/components/themed-text';

import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { Palette } from '@/constants/palette';
import { Background } from '@/components/background';
import { useState } from 'react';
import { CircleQuestionMark } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function LibraryScreen() {
  const router = useRouter();
  const articles = useArticleStore((s) => s.articles);
  const markAsRead = useArticleStore((s) => s.markAsRead);
  const deleteArticle = useArticleStore((s) => s.deleteArticle);
  const openArticle = useOpenArticle();
  const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });
  type Filter = 'all' | 'unread' | 'read' | 'notes';
  const [filter, setFilter] = useState<Filter>('all');

  const sortedArticles = [...articles].sort((a, b) => 
    b.dateAdded.localeCompare(a.dateAdded)
  );

  function confirmDelete(article: Article) {
    if (article.dateRead) {
      Alert.alert(
        "Can't remove read articles.",
        'Read articles stay in your history so your streak and stats stay accurate.',
      );
      return;
    }
    Alert.alert('Remove this article?', article.title, [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => deleteArticle(article.id),
      },
    ]);
  }

  if (!fontsLoaded) return null;

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread' },
    { key: 'read', label: 'Read' },
    { key: 'notes', label: 'Notes' },
  ];

  const EMPTY_MESSAGES: Record<Filter, string> = {
    all: 'Nothing saved yet. Share some Substack articles!',
    unread: "You're all caught up. Nothing unread.",
    read: 'Nothing read yet. Pick something from Home.',
    notes: 'No notes yet. Add one when you finish an article.',
  };

  const visible = sortedArticles.filter((a) => {
    switch (filter) {
      case 'unread':
        return !a.dateRead;
      case 'read':
        return Boolean(a.dateRead);
      case 'notes':
        return Boolean(a.note?.trim());
      case 'all':
      default:
        return true;
    }
  });

  const counts: Record<Filter, number> = {
    all: articles.length,
    unread: articles.filter((a) => !a.dateRead).length,
    read: articles.filter((a) => a.dateRead).length,
    notes: articles.filter((a) => a.note?.trim()).length,
  };

  return (
    <View style={styles.libraryView}>
      <Background 
        base={Palette.darkGreen}
        light={Palette.darkerGreen}
        lightSoft={Palette.darkGreen}
        shadow={Palette.lightGreen}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={styles.libraryHeading}>Library</Text>
        <Pressable hitSlop={12} onPress={() => { router.push('/onboarding'); }} accessibilityLabel='How Unfold Works'>
          <CircleQuestionMark size={28} color={Palette.darkerGreen} strokeWidth={2} />
        </Pressable>
      </View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.chipsRow}
        style={styles.chipScroll}
      >
        {FILTERS.map(({ key, label }) => {
          const selected = filter === key;
          return (
            <Pressable
              key={key}
              accessibilityRole='button'
              accessibilityState={{ selected }}
              onPress={() => {
                LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                setFilter(key);
              }}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {label} {counts[key]}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.libraryList}
        renderItem={({ item, index }) => (
          <ArticleCard article={item} index={index} onPress={() => openArticle(item)} onLongPress={() => confirmDelete(item)} />
        )}
        ListEmptyComponent={
          <Text style={styles.libraryEmptyText}>{EMPTY_MESSAGES[filter]}</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  libraryView: {
    padding: 20,
    flex: 1, 
    paddingTop: 60,
    backgroundColor: Palette.darkGreen,
  },
  libraryHeading: {
    fontFamily: 'BethEllen_400Regular',
    lineHeight: 100,
    fontSize: 48,
    color: Palette.darkerGreen,
  },
  libraryList: {
    paddingTop: 50, 
    paddingHorizontal: 16, 
    paddingBottom: 120,
  },
  libraryEmptyText: {
    fontFamily: 'GrapeNuts_400Regular',
    fontSize: 25,
    textAlign: 'center'
  },
  chipsRow: {
    gap: 10,
    paddingVertical: 6,
  },
  chipScroll: {
    flexGrow: 0,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Palette.white,
  },
  chipSelected: {
    backgroundColor: Palette.white,
  },
  chipText: {
    fontFamily: 'GiveYouGlory_400Regular',
    fontSize: 18,
    color: Palette.white,
  },
  chipTextSelected: {
    color: Palette.darkerGreen,
  },
});
