import { StyleSheet } from "react-native";
import Svg, { Defs, RadialGradient, Stop, Rect, Circle, Filter, FeGaussianBlur, G } from "react-native-svg";
import { Palette } from "@/constants/palette";

export function Background() {
    return (
        <>
            <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
                <Defs>
                    <RadialGradient id="blobLight" cx="50%" cy="50%" r="50%">
                        <Stop offset="0" stopColor={Palette.darkGreen} stopOpacity="0.9" />
                        <Stop offset="1" stopColor={Palette.darkGreen} stopOpacity="0" />
                    </RadialGradient>
                    <RadialGradient id="blobLightSoft" cx="50%" cy="50%" r="50%">
                        <Stop offset="0" stopColor={Palette.lightGreen} stopOpacity="0.72" />
                        <Stop offset="1" stopColor={Palette.lightGreen} stopOpacity="0" />
                    </RadialGradient>
                    <RadialGradient id="blobShadow" cx="50%" cy="50%" r="50%">
                        <Stop offset="0" stopColor={Palette.darkerGreen} stopOpacity="0.95" />
                        <Stop offset="1" stopColor={Palette.darkerGreen} stopOpacity="0" />
                    </RadialGradient>
                    <Filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
                        <FeGaussianBlur stdDeviation="28" />
                    </Filter>
                </Defs>
                <Rect width="100%" height="100%" fill="#2F4A35" />
                <G filter="url(#softBlur)">
                    <Circle cx="35%" cy="102%" r="58%" fill="url(#blobLight)" />
                    <Circle cx="98%" cy="38%" r="48%" fill="url(#blobLightSoft)" />
                    <Circle cx="2%" cy="24%" r="22%" fill="url(#blobShadow)" />
                    <Circle cx="30%" cy="5%" r="22%" fill="url(#blobLightSoft)" />
                </G>
            </Svg>
            {/* grain layer */}
            {/* <Image
                source={require('@/assets/images/noise.png')}
                resizeMode="repeat"
                style={[StyleSheet.absoluteFill, { opacity: 0.15 }]}
                pointerEvents="none"
            /> */}
        </>
    )
}