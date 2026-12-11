import { View } from "react-native";
import Animated, { useSharedValue, useAnimatedProps, withTiming, withDelay, Easing, useAnimatedStyle, withSpring, withRepeat, withSequence, cancelAnimation } from "react-native-reanimated";
import Svg, { Circle, ClipPath, Defs, Rect, Path } from "react-native-svg";
import { useEffect, useState } from "react";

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

function FlameCircle({ id, filled, startFilled, delay, duration }: { id: string; filled: boolean; startFilled: boolean; delay: number; duration: number }) {
    const progress = useSharedValue(startFilled? 1 : 0);
    const flicker = useSharedValue(1);
    useEffect(() => {
        const target = filled ? 1 : 0;
        progress.value = withDelay(delay, withTiming(target, { duration, easing: filled ? Easing.out(Easing.quad) : Easing.in(Easing.quad) }));
        if (filled) {
            // TODO 1: spring `pop` to 1, starting late in the fill (delay + duration * 0.6)
            // TODO 2: once popped, loop `flicker` gently between about 0.94 and 1.06
        } else {
            // TODO 3: stop the flicker, then shrink `pop` to 0 quickly, starting at `delay`
        }
    }, [filled, delay, progress, duration]);
    
    const animatedProps = useAnimatedProps(() => {
        const height = progress.value * 2 * R;
        return {
            y: (SIZE / 2 + R) - progress.value * 2 * R,
            height,
        };
    });
    return (
        <Svg width={SIZE} height={SIZE}>
            <Defs>
                <ClipPath id={id}>
                    <Circle cx={SIZE/2} cy={SIZE/2} r={R} />
                </ClipPath>
            </Defs>
            <AnimatedRect x={0} width={SIZE} fill="#F28C28" clipPath={`url(#${id})`} animatedProps={animatedProps} />
            <Circle cx={SIZE/2} cy={SIZE/2} r={R} stroke="#12301A" strokeWidth={2} fill="none" />
        </Svg>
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