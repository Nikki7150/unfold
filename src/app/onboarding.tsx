import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/store/useSettingsStore';

const STEPS = [
    { title: 'Unfold', body: 'nvv' },
    { title: 'How to add articles', body: 'nvv' },
    { title: 'The Daily Nudge', body: 'nvv' },
]
const TOTAL_STEPS = STEPS.length;

export default function OnboardingScreen() {
    const router = useRouter();
    const completeOnboarding = useSettingsStore((s) => s.completeOnboarding);
    const [step, setStep] = useState(0);
    const isFirst = step === 0;
    const isLast = step === TOTAL_STEPS - 1;
    const currentStep = STEPS[step];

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

    const handleBack = () {
        if (isFirst) {
            setStep((prev) => prev - 1);
        }
    };

    return (
        <View>
            <View style={styles.bottomBar}>
                <Pressable onPress={handleBack}><Text>Back</Text></Pressable>
                <Pressable onPress={finish}><Text>Skip</Text></Pressable>
                <Pressable onPress={handleNext}><Text>Next</Text></Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    dot: {

    },
    dotActive: {

    },
    dots: {

    },
    bottomBar: {

    },
})