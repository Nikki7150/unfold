import { FlatList, Text, View, StyleSheet, Alert, Pressable } from 'react-native';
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

export default function LibraryScreen() {
  const articles = useArticleStore((s) => s.articles);
  const markAsRead = useArticleStore((s) => s.markAsRead);
  const deleteArticle = useArticleStore((s) => s.deleteArticle);
  const openArticle = useOpenArticle();
  const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });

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

  return (
    <View style={styles.libraryView}>
      <Background 
        base={Palette.darkGreen}
        light={Palette.darkerGreen}
        lightSoft={Palette.darkGreen}
        shadow={Palette.lightGreen}
      />
      <Text style={styles.libraryHeading}>Library</Text>
      <FlatList
        data={sortedArticles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.libraryList}
        renderItem={({ item, index }) => (
          <ArticleCard article={item} index={index} onPress={() => openArticle(item)} onLongPress={() => confirmDelete(item)} />
        )}
        ListEmptyComponent={
          <Text style={styles.libraryEmptyText}>Nothing saved yet. Share some Substack articles!</Text>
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
  }
});
