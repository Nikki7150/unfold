import { Pressable, StyleSheet, Text, View } from "react-native";

import { useOpenArticle } from "@/hooks/useOpenArticle";
import { useArticleStore } from "@/store/useArticleStore";
import { getTodaysPick, pickArticle } from "@/utils/pickArticle";
import { getCircleCount, getStreak } from "@/utils/streak";
import { isSameDay } from "date-fns";

import { Background } from "@/components/background";
import { GlassCard } from "@/components/glass-card";
import { StreakCircles } from "@/components/streak-circles";
import { Palette } from "@/constants/palette";
import { useSettingsStore } from "@/store/useSettingsStore";
import { BethEllen_400Regular, useFonts } from "@expo-google-fonts/beth-ellen";
import { GiveYouGlory_400Regular } from "@expo-google-fonts/give-you-glory";
import { GrapeNuts_400Regular } from "@expo-google-fonts/grape-nuts";
import { format } from "date-fns";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ArticleCard } from "@/components/article-card";

export default function HomeScreen() {
  const setPicked = useArticleStore((s) => s.setPicked);
  const articles = useArticleStore((s) => s.articles);
  const openArticle = useOpenArticle();
  const todaysPick = getTodaysPick(articles);
  const hasUnread = articles.some((a) => !a.dateRead);
  const streak = getStreak(articles);
  const lastShownStreak = useSettingsStore((s) => s.lastShownStreak);
  const setLastShownStreak = useSettingsStore((s) => s.setLastShownStreak);
  const updateLongestStreak = useSettingsStore((s) => s.updateLongestStreak);
  const readToday = articles.some(
    (a) => a.dateRead && isSameDay(new Date(a.dateRead), new Date()),
  );
  const [fontsLoaded] = useFonts({
    BethEllen_400Regular,
    GiveYouGlory_400Regular,
    GrapeNuts_400Regular,
  });
  const [fromStreak, setFromStreak] = useState(lastShownStreak);
  const [hydrated, setHydrated] = useState(
    useSettingsStore.persist.hasHydrated(),
  );
  const [circles, setCircles] = useState<{ initial: number; count: number } | null>(null);

  useEffect(
    () => useSettingsStore.persist.onFinishHydration(() => setHydrated(true)),
    [],
  );

  useFocusEffect(
    useCallback(() => {
      if (!hydrated) return;
      useSettingsStore.getState().setLastShownStreak(5);
      const prev = getCircleCount(useSettingsStore.getState().lastShownStreak);
      const next = getCircleCount(streak);
      setCircles((c) => ({ initial: c ? c.initial : prev, count: next }));
      updateLongestStreak(streak);
      
      setLastShownStreak(streak);
    }, [hydrated, streak, updateLongestStreak]),
  );

  function handlePick() {
    const chosen = pickArticle(articles);
    if (chosen) setPicked(chosen.id);
  }

  let content;
  if (todaysPick) {
    content = (
      <>
        <GlassCard style={styles.pickReadButton}>
          <Text style={styles.pickButtonText}>Today's read</Text>
          <ArticleCard
            article={todaysPick}
            index={0}
            onPress={() => openArticle(todaysPick)}
            style={{ marginTop: 0 }}
          />
        </GlassCard>
      </>
    );
  } else if (readToday) {
    content = (
      <GlassCard style={styles.pickReadButton}>
        <Text style={styles.pickButtonText}>You've read today's article. See you tomorrow!</Text>
      </GlassCard>
    )
  } else if (!hasUnread) {
    if (articles.length === 0) {
      content = <Text style={styles.pickButtonText}>Nothing saved yet</Text>;
    } else {
      content = <Text style={styles.pickButtonText}>You've read everything</Text>;
    }
  } else {
    content = (
      <Pressable onPress={handlePick} style={{ width: "100%" }}>
        <GlassCard style={styles.pickReadButton}>
          <Text style={styles.pickButtonText}>Pick today's read</Text>
        </GlassCard>
      </Pressable>
    );
  }

  if (!fontsLoaded) return null;

  const today = new Date();
  const day = format(today, "EEEE");
  const date = format(today, "MMMM d");

  return (
    <View style={styles.indexContainer}>
      <Background 
        base={Palette.darkerGreen}
        light={Palette.darkGreen}
        lightSoft={Palette.lightGreen}
        shadow={Palette.darkerGreen}
      />
      <Text style={styles.dateText}>{day}</Text>
      <Text style={styles.indexTitle}>{date}</Text>
      {content}
      <View style={styles.streakContainer}>
        <Text style={styles.streakText}>Your Streak - {getCircleCount(streak)} out of 7 days read</Text>
        {circles && <StreakCircles initialCount={circles.initial} count={circles.count} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  indexContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 20,
    paddingTop: 60,
    gap: 10,
  },
  dateText: {
    color: Palette.darkerGreen,
    fontFamily: "BethEllen_400Regular",
    fontSize: 15,
    textTransform: "uppercase",
  },
  indexTitle: {
    color: Palette.lightGreen,
    fontFamily: "BethEllen_400Regular",
    fontSize: 40,
    lineHeight: 70,
  },
  pickReadButton: {
    padding: 24,
    borderRadius: 24,
    width: "100%",
  },
  pickButtonText: {
    textAlign: "center",
    fontFamily: "GiveYouGlory_400Regular",
    fontSize: 30,
    color: Palette.white,
  },
  pickTitle: { 
    fontSize: 20, 
    fontWeight: "600",
    fontFamily: "BethEllen_400Regular",
  },
  streakText: {
    textAlign: "center",
    fontFamily: "GrapeNuts_400Regular",
    fontSize: 25,
    color: Palette.lightGreen,
  },
  streakContainer: {
    display: 'flex',
    alignItems: 'center',
    padding: 10,
    gap: 5,
  },
});
