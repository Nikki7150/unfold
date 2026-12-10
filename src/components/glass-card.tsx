import { View, StyleSheet, ViewProps } from 'react-native';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';

export function GlassCard({ style, children }: ViewProps) {
    console.log('glass available:', isLiquidGlassAvailable());
    if (isLiquidGlassAvailable()) {
        return (
        <GlassView glassEffectStyle="clear" tintColor="rgba(170, 175, 172, 0.09)" isInteractive style={style}>
            {children}
        </GlassView>
        );
    }
    return <View style={[style, styles.fallback]}>{children}</View>;
}

const styles = StyleSheet.create({
    fallback: {
        backgroundColor: 'rgba(255, 255, 255, 0.18)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
});