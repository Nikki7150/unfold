import { View } from "react-native";
import Animated, { useSharedValue, useAnimatedProps, withTiming, withDelay, Easing, useAnimatedStyle, withSpring, withRepeat, withSequence, cancelAnimation, useReducedMotion } from "react-native-reanimated";
import Svg, { Circle, ClipPath, Defs, Rect, Path } from "react-native-svg";
import { useEffect, useState } from "react";
import { Palette } from "@/constants/palette";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const SIZE = 36;
const R = 16;
const START_DELAY = 400;
const FILL_DURATION = 600;
const FILL_STEP = 80;
const EMPTY_DURATION = 550;
const EMPTY_STEP = EMPTY_DURATION;
const FLAME_PATH =
    "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z";
const GLYPH = 18;

function FlameCircle({ id, index, filled, startFilled, delay, duration }: { id: string; index: number; filled: boolean; startFilled: boolean; delay: number; duration: number }) {
    const progress = useSharedValue(startFilled? 1 : 0);
    const pop = useSharedValue(startFilled ? 1 : 0);
    const flicker = useSharedValue(1);
    const reducedMotion = useReducedMotion();
    useEffect(() => {
        const target = filled ? 1 : 0;
        progress.value = withDelay(
            delay,
            withTiming(target, { duration, easing: filled ? Easing.out(Easing.quad) : Easing.in(Easing.quad) }),
        );
        cancelAnimation(flicker);
        flicker.value = 1;
        if (filled) {
            pop.value = withDelay(delay + duration * 0.6, withSpring(1, { damping: 7, stiffness: 160 }));
            if (!reducedMotion) {
                const sway = 600 + index * 70;
                flicker.value = withDelay(
                    delay + duration * 0.6,
                    withRepeat(
                        withSequence(
                            withTiming(1.06, { duration: sway, easing: Easing.inOut(Easing.sin) }),
                            withTiming(0.94, { duration: sway, easing: Easing.inOut(Easing.sin) }),
                        ),
                        -1,
                        true,
                    ),
                );
            }
        } else {
            pop.value = withDelay(delay, withTiming(0, { duration: 150 }));
        }
        return () => {
            cancelAnimation(flicker);
            cancelAnimation(pop);
        };
    }, [filled, delay, duration, index, progress, pop, flicker, reducedMotion]);
    const glyphStyle = useAnimatedStyle(() => ({
        opacity: pop.value,
        transform: [
            { scale: pop.value * flicker.value },
            { rotate: `${(flicker.value - 1) * 40}deg` },
        ],
    }));
    const animatedProps = useAnimatedProps(() => {
        const height = progress.value * 2 * R;
        return {
            y: (SIZE / 2 + R) - progress.value * 2 * R,
            height,
        };
    });
    return (
        <View style={{ width: SIZE, height: SIZE }}>
            <Svg width={SIZE} height={SIZE}>
                <Defs>
                    <ClipPath id={id}>
                        <Circle cx={SIZE/2} cy={SIZE/2} r={R} />
                    </ClipPath>
                </Defs>
                <AnimatedRect x={0} width={SIZE} fill={Palette.lightGreen} clipPath={`url(#${id})`} animatedProps={animatedProps} />
                <Circle cx={SIZE/2} cy={SIZE/2} r={R} stroke={Palette.darkerGreen} strokeWidth={2} fill="none" />
            </Svg>
        <Animated.View
            pointerEvents="none"
            style={[
                { position: "absolute", left: (SIZE - GLYPH) / 2, top: (SIZE - GLYPH) / 2, width: GLYPH, height: GLYPH },
                glyphStyle,
            ]}
            >
                <Svg width={GLYPH} height={GLYPH} viewBox="0 0 24 24">
                    <Path d={FLAME_PATH} fill={Palette.yellow} />
                </Svg>
            </Animated.View>
        </View>
    );
}

export function StreakCircles({ count, initialCount }: { count: number; initialCount: number }) {
    const [tracker, setTracker] = useState({ previous: initialCount, current: count });
    if (tracker.current !== count) {
        setTracker({ previous: tracker.current, current: count });
    }
    const { previous } = tracker;
    const emptying = count < previous;
    return (
        <View style={{ flexDirection: "row", gap: 8 }}>
            {Array.from({ length: 7 }, (_, i) => {
                const delay = emptying
                    ? START_DELAY + Math.max(0, previous - 1 - i) * EMPTY_STEP
                    : START_DELAY + Math.max(0, i - previous) * FILL_STEP;
                return (
                <FlameCircle
                    key={i}
                    index={i}
                    id={`clip${i}`}
                    filled={i < count}
                    startFilled={i < initialCount}
                    delay={delay}
                    duration={emptying ? EMPTY_DURATION : FILL_DURATION}
                />
                );
            })}
        </View>
    );
}
