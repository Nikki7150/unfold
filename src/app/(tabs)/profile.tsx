import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useArticleStore } from '@/store/useArticleStore';
import { getCircleCount, getFreezesLeft, getStreak } from '@/utils/streak';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { Palette } from '@/constants/palette';
import { GlassCard } from '@/components/glass-card';
import { StreakCircles } from '@/components/streak-circles';
import { Background } from '@/components/background';
import { useRouter } from 'expo-router';
import { useNotificationPermission } from '@/hooks/useNotificationPermission';
import { useEffect } from 'react';
import { scheduleDailyReminder } from '@/utils/notifications';

export default function ProfileScreen() {
    const router = useRouter();
    const articles = useArticleStore((s) => s.articles);
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });
    const { status, loading, isGranted, requestNotificationsPermission, openNotificationsSettings } = useNotificationPermission();

    const streak = getStreak(articles);
    const totalRead = articles.filter((article) => article.dateRead).length;
    const savedUnread = articles.filter((article) => !article.dateRead).length;

    const reminderHour = useSettingsStore((s) => s.reminderHour);
    const reminderMinute = useSettingsStore((s) => s.reminderMinute);
    const longestStreak = useSettingsStore((s) => s.longestStreak);
    const setReminderTime = useSettingsStore((s) => s.setReminderTime);

    useEffect(() => {
        if (isGranted) scheduleDailyReminder(reminderHour, reminderMinute);
    }, [isGranted, reminderHour, reminderMinute]);

    const pickerValue = new Date();
    pickerValue.setHours(reminderHour, reminderMinute, 0, 0);

    const latestNote = articles
        .filter((a) => a.dateRead && a.note)
        .sort((a, b) => b.dateRead!.localeCompare(a.dateRead!))[0];

    const freezesLeft = getFreezesLeft(articles);

    const longestDays = Math.max(longestStreak, streak);

    const remaining = 7 - getCircleCount(streak);

    if (!fontsLoaded) return null;

    return (
        <View style={styles.profileView}>
            <Background 
                base={Palette.lightGreen}
                light={Palette.darkerGreen}
                lightSoft={Palette.darkGreen}
                shadow={Palette.lightGreen}
            />
            <ScrollView contentContainerStyle={styles.profileContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.profileHeading}>Profile</Text>
                <GlassCard style={styles.streakContainer}>
                    <View style={styles.streakTopRow}>
                        <View>
                            <Text style={{ fontSize: 64, lineHeight: 60, fontFamily: 'GrapeNuts_400Regular', color: Palette.darkerGreen, }}>{streak}</Text>
                            <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, color: Palette.black, }}>day streak</Text>
                        </View>
                        <Text style={{ borderRadius: 20, padding: 5, paddingHorizontal: 10, backgroundColor: Palette.white, fontFamily: 'GiveYouGlory_400Regular', fontSize: 16, color: Palette.yellow, }}>Longest: {longestDays} {`${longestDays === 1 ? 'day' : 'days'}`}</Text>
                    </View>
                    <StreakCircles initialCount={getCircleCount(streak)} count={getCircleCount(streak)} />
                    <Text style={{ fontFamily: 'GiveYouGlory_400Regular', fontSize: 19, color: Palette.white, }}>{remaining === 0 ? 'Row full!' : `${remaining} more ${remaining === 1 ? 'day': 'days'} to fill the row`}</Text>
                </GlassCard>
                {__DEV__ && <Pressable onPress={() => router.push('/onboarding')}><Text>onboard</Text></Pressable>}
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
                    <Text style={styles.settingsHeading}>Latest Note</Text>
                    {latestNote ? (
                        <>
                            <Text style={styles.noteArticleTitle} numberOfLines={1}>{latestNote.title}</Text>
                            <Text style={styles.noteText} numberOfLines={3}>{latestNote.note}</Text>
                        </>
                    ): (
                        <Text style={styles.noteEmpty}>
                            No notes yet. Add one when you finish an article and it will show up here.
                        </Text>
                    )}
                    
                </GlassCard>
                <GlassCard style={styles.settingsConst}>
                    <View style={styles.settingsColumn}>
                        <Text style={styles.settingsHeading}>Daily Reminder</Text>
                        <DateTimePicker
                            value={pickerValue}
                            mode='time'
                            display='compact'
                            accentColor={Palette.accent}
                            onValueChange={(_event, date) => {
                                if (date) {
                                    setReminderTime(date.getHours(), date.getMinutes());
                                }
                            }}
                        />
                    </View>
                    <View style={styles.horizontal}></View>
                    {!loading && !isGranted && (
                        <View style={styles.permissionBlock}>
                            <Text style={styles.permissionText}>
                                {status === 'denied'
                                    ? 'Notifications are blocked for Unfold. Turn them on it Settings.'
                                    : 'Reminders are off.'
                                }
                            </Text>
                            <Pressable
                                accessibilityRole='button'
                                onPress={() => 
                                    status === 'denied' ? openNotificationsSettings() : requestNotificationsPermission()
                                }
                                style={styles.permissionButton}
                            >
                                <Text style={styles.permissionButtonText}>
                                    {status === 'denied' ? 'Open Settings' : 'Turn on reminders'}
                                </Text>
                            </Pressable>
                            <View style={styles.horizontal}></View>
                        </View>
                        
                    )}
                    <View style={styles.settingsColumn}>
                        <Text style={styles.settingsHeading}>Streak Freeze</Text>
                        <Text style={styles.settingsContent}>{freezesLeft} left this week</Text>
                    </View>
                </GlassCard>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    profileView: {
        flex: 1, 
        backgroundColor: Palette.lightGreen,
    },
    profileContent: {
        padding: 20,
        paddingTop: 60,
        gap: 20,
        paddingBottom: 140,
    },
    profileHeading: {
        fontFamily: 'BethEllen_400Regular',
        lineHeight: 100,
        fontSize: 48,
        color: Palette.darkerGreen,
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
        color: Palette.darkerGreen,
    },
    statsContent: {
        fontFamily: 'GiveYouGlory_400Regular',
        fontSize: 40,
        lineHeight: 50,
        color: Palette.yellow,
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
    },
    settingsColumn: {
        display: 'flex', 
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    settingsHeading: {
        fontFamily: 'GrapeNuts_400Regular',
        fontSize: 20,
        color: Palette.white,
    },
    settingsContent: {
        fontFamily: 'GrapeNuts_400Regular',
        fontSize: 17,
        color: Palette.darkerGreen,
    },
    noteArticleTitle: {
        fontFamily: 'BethEllen_400Regular',
        fontSize: 18,
        lineHeight: 29,
        color: Palette.darkerGreen,
    },
    noteText: {
        fontFamily: 'GrapeNuts_400Regular',
        fontSize: 19,
        lineHeight: 28,
        color: Palette.white,
    },
    noteEmpty: {
        fontFamily: 'GiveYouGlory_400Regular',
        fontSize: 17,
        color: Palette.white,
    },
    permissionBlock: {
        gap: 10,
    },
    permissionText: {
        fontFamily: 'GiveYouGlory_400Regular',
        fontSize: 17,
        color: Palette.white,
    },
    permissionButton: {
        alignSelf: 'flex-start',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 999,
        backgroundColor: Palette.white,
    },
    permissionButtonText: {
        fontFamily: 'GrapeNuts_400Regular',
        fontSize: 18,
        color: Palette.darkerGreen,
    },
});