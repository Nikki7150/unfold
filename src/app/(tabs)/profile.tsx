import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useArticleStore } from '@/store/useArticleStore';
import { getCircleCount, getStreak } from '@/utils/streak';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { Palette } from '@/constants/palette';
import { GlassCard } from '@/components/glass-card';
import { StreakCircles } from '@/components/streak-circles';
import { useState } from 'react';

export default function ProfileScreen() {
    const articles = useArticleStore((s) => s.articles);
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });

    const streak = getStreak(articles);
    const totalRead = articles.filter((article) => article.dateRead).length;
    const savedUnread = articles.filter((article) => !article.dateRead).length;

    const reminderHour = useSettingsStore((s) => s.reminderHour);
    const reminderMinute = useSettingsStore((s) => s.reminderMinute);
    const longestStreak = useSettingsStore((s) => s.longestStreak);
    const setReminderTime = useSettingsStore((s) => s.setReminderTime);
    const pickerValue = new Date();
    pickerValue.setHours(reminderHour, reminderMinute, 0, 0);

    if (!fontsLoaded) return null;

    return (
        <View style={styles.profileView}>
            <Text style={styles.profileHeading}>Profile</Text>
            <GlassCard style={styles.streakContainer}>
                <View style={styles.streakTopRow}>
                    <View>
                        <Text style={{ fontSize: 64, lineHeight: 60, fontFamily: 'GrapeNuts_400Regular', }}>{streak}</Text>
                        <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, }}>day streak</Text>
                    </View>
                    <Text style={{ borderRadius: 20, padding: 5, paddingHorizontal: 10, backgroundColor: 'rgba(247, 243, 234, 0.49)', fontFamily: 'GiveYouGlory_400Regular', fontSize: 16, }}>Longest: {Math.max(longestStreak, streak)} days</Text>
                </View>
                <StreakCircles initialCount={getCircleCount(streak)} count={getCircleCount(streak)} />
                <Text style={{ fontFamily: 'GiveYouGlory_400Regular', fontSize: 17, }}>{7 - streak} more days to fill the row</Text>
            </GlassCard>
            <View style={styles.statsContainer}>
                <GlassCard style={styles.statsColumn}>
                    <Text style={styles.statsHeading}>Articles read</Text>
                    <Text style={styles.statsContent}>{totalRead}</Text>
                </GlassCard>
                <GlassCard style={styles.statsColumn}>
                    <Text style={styles.statsHeading}>Saved, unread</Text>
                    <Text style={styles.statsContent}>{savedUnread}</Text>
                </GlassCard>
            </View>
            <GlassCard style={styles.latestNoteCont}>
                <Text>Latest Note</Text>
                <Pressable><Text>See all notes</Text></Pressable>
                <Text>article Heading</Text>
                <Text>Note</Text>
            </GlassCard>
            <GlassCard style={styles.settingsConst}>
                <Text>Daily Reminder</Text>
                <DateTimePicker
                    value={pickerValue}
                    mode='time'
                    display='compact'
                    onValueChange={(_event, date) => {
                        if (date) {
                            setReminderTime(date.getHours(), date.getMinutes());
                        }
                    }}
                />
                <View style={styles.horizontal}></View>
            </GlassCard>
        </View>
    );
}

const styles = StyleSheet.create({
    profileView: {
        padding: 20,
        flex: 1, 
        paddingTop: 60,
        backgroundColor: Palette.lightGreen,
        gap: 20,
    },
    profileHeading: {
        fontFamily: 'BethEllen_400Regular',
        lineHeight: 100,
        fontSize: 48,
        color: Palette.darkGreen,
    },
    streakContainer: {
        padding: 20,
        borderRadius: 24,
        width: "100%",
        gap: 8,
    },
    streakTopRow: {
        display: 'flex', 
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between'
    },
    statsContainer: {
        width: '100%',
        flexDirection: 'row',
        gap: 12,
    },
    statsColumn: {
        padding: 15,
        borderRadius: 24,
        gap: 5,
        flex: 1,
        paddingBottom: 0,
    },
    statsHeading: {
        fontFamily: 'GrapeNuts_400Regular',
        fontSize: 20,
    },
    statsContent: {
        fontFamily: 'GiveYouGlory_400Regular',
        fontSize: 40,
        lineHeight: 50,
    },
    latestNoteCont: {
        padding: 20,
        borderRadius: 24,
        width: "100%",
        gap: 8,
    },
    settingsConst: {
        padding: 20,
        borderRadius: 24,
        width: "100%",
        gap: 8,
    },
    horizontal: {
        height: 1,
        width: '100%',
        backgroundColor: 'white',
        marginVertical: 10,
    },
});