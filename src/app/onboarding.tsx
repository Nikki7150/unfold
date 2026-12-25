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

const STEPS = [
    { 
        title: 'Unfold', 
        body: 'nvv' 
    },
    { 
        title: 'How to add articles', 
        body: 'Share an article from the Substack app or website to Unfold' 
    },
    { 
        title: 'The Daily Nudge', 
        body: 'Set a daily reminder to read just one article every day and try to keep your streak alive.' 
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

    return (
        <View style={styles.onboardContainer}>
            <View style={styles.content}>
                <Text>{currentStep.title}</Text>
                <Text>{currentStep.body}</Text>
            </View>
            <View style={styles.dots}>
                {STEPS.map((_, i) => (
                    <View
                        key={i}
                        style={[styles.dot, i === step && styles.dotActive]}
                    />
                ))}
            </View>
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
                {!isFirst ? (
                    <Pressable onPress={handleBack} hitSlop={12}><ChevronLeft size={24} color={Palette.darkerGreen} strokeWidth={2} /></Pressable>
                ) : (
                    <View style={styles.placeholder} />
                )}
                {!isLast && (
                    <Pressable onPress={finish} hitSlop={12}><Text style={{ fontFamily: 'GiveYouGlory_400Regular', fontSize: 20, }}>Skip</Text></Pressable>
                )}
                <Pressable onPress={handleNext}><Text><ChevronRight size={24} color={Palette.darkerGreen} strokeWidth={2} /></Text></Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    onboardContainer: {
        padding: 20,
        flex: 1, 
        paddingTop: 60,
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
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
        bottom: 0,
    },
    content: {

    },
    placeholder: {
        width: 25,
    },
})