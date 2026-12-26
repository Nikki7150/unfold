import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/store/useSettingsStore';
import { Palette } from '@/constants/palette';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { requestNotificationPermission, scheduleDailyReminder } from '@/utils/notifications';

const STEPS = [
    { 
        title: 'Unfold', 
        body: 'Save the Substack articles you want to read. Each day, Unfold picks one for you, so the pile finally gets smaller.',
        image: '',
    },
    { 
        title: 'How to add articles', 
        body: 'Open any article in the Substack app or Safari, tap Share, and choose Unfold. Not there? Scroll to the end of the row, tap More, and add.',
        image: '',
    },
    { 
        title: 'The Daily Nudge', 
        body: 'Set a daily reminder to read just one article every day and try to keep your streak alive.',
        image: '',
    },
];

const TOTAL_STEPS = STEPS.length;

export default function OnboardingScreen() {
    const router = useRouter();
    const completeOnboarding = useSettingsStore((s) => s.completeOnboarding);
    const [step, setStep] = useState(0);
    const isFirst = step === 0;
    const isLast = step === TOTAL_STEPS - 1;
    const currentStep = STEPS[step];
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });
    const insets = useSafeAreaInsets();

    const reminderHour = useSettingsStore((s) => s.reminderHour);
    const reminderMinute = useSettingsStore((s) => s.reminderMinute);
    const setReminderTime = useSettingsStore((s) => s.setReminderTime);
    const pickerValue = new Date();
    pickerValue.setHours(reminderHour, reminderMinute, 0, 0);

    const finish = () => {
        completeOnboarding();
        router.replace('/');
    };

    const handleNext = () => {
        if (isLast) {
            finish();
        } else {
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (!isFirst) {
            setStep((prev) => prev - 1);
        }
    };

    const enableReminders = async () => {
        const granted = await requestNotificationPermission();
        if (granted) {
            await scheduleDailyReminder(reminderHour, reminderMinute);
        }
        finish();
    };

    return (
        <View style={styles.onboardContainer}>
            <View style={styles.content}>
                <Text style={styles.heading}>{currentStep.title}</Text>
                <Text style={styles.body}>{currentStep.body}</Text>
                {isLast && (
                    <View style={styles.reminderBlock}>
                        <DateTimePicker
                            value={pickerValue}
                            mode="time"
                            display='compact'
                            accentColor={Palette.accent}
                            onValueChange={(_event, date) => {
                                if (date) setReminderTime(date.getHours(), date.getMinutes());
                            }}
                        />
                        <Pressable onPress={enableReminders} style={styles.turnOnButton}>
                            <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, }}>Turn on Reminders</Text>
                        </Pressable>
                        <Pressable onPress={finish} style={styles.notNowButton}>
                            <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, }}>Not now</Text>
                        </Pressable>
                    </View>
                )}
                {!!currentStep.image && (
                    <View style={styles.image} />
                )}
            </View>
            <View style={styles.dots}>
                {STEPS.map((_, i) => (
                    <View
                        key={i}
                        style={[styles.dot, i === step && styles.dotActive]}
                    />
                ))}
            </View>
            <View style={[styles.bottomBar, { bottom: Math.max(insets.bottom, 12) }]}>
                {!isFirst ? (
                    <Pressable onPress={handleBack} hitSlop={12}><ChevronLeft size={24} color={Palette.darkerGreen} strokeWidth={2} /></Pressable>
                ) : (
                    <View style={styles.placeholder} />
                )}
                {!isLast && (
                    <Pressable onPress={finish} hitSlop={12}><Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, }}>Skip</Text></Pressable>
                )}
                <Pressable onPress={handleNext} hitSlop={12}>
                    {isLast ? (
                        <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, }}>Get Started</Text>
                    ) : (
                        <ChevronRight size={24} color={Palette.darkerGreen} strokeWidth={2} />
                    )}
                    </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    onboardContainer: {
        padding: 20,
        flex: 1, 
        paddingTop: 0,
        backgroundColor: Palette.lightGreen,
        gap: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    dot: {
        width: 10,
        height: 10,
        backgroundColor: Palette.darkGreen,
        borderRadius: 10,
    },
    dotActive: {
        width: 10,
        height: 10,
        backgroundColor: Palette.darkerGreen,
        borderRadius: 10,
    },
    dots: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
    },
    bottomBar: {
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
    },
    content: {
        width: '100%',
        height: '70%',
        justifyContent: 'flex-start',
        gap: 10,
    },
    placeholder: {
        width: 25,
    },
    heading: {
        fontFamily: 'BethEllen_400Regular', 
        fontSize: 40,
        color: Palette.white,
        textAlign: 'left',
        lineHeight: 66,
    },
    body: {
        fontFamily: 'GiveYouGlory_400Regular', 
        fontSize: 23,
        color: Palette.darkerGreen,
        textAlign: 'left',
    },
    image: {
        height: '50%',
        backgroundColor: Palette.darkerGreen,
    },
    reminderBlock: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    turnOnButton: {
        padding: 10,
        backgroundColor: Palette.darkGreen,
        borderRadius: 10,
    },
    notNowButton: {
        padding: 10,
        borderWidth: 2,
        borderColor: Palette.darkGreen,
        borderRadius: 10,
    },
})