import { Pressable, Text, View, StyleSheet, LayoutAnimation, Alert, StyleProp, ViewStyle } from 'react-native';
import { ImageBackground } from 'expo-image';
import { Article } from '@/types/article';
import { useState } from 'react';
import { useArticleStore } from '@/store/useArticleStore';
import { formatDistanceToNow} from 'date-fns';

import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { Palette } from '@/constants/palette';

type ArticleCardProps = {
    article: Article;
    index: number;
    onPress: () => void;
    onLongPress?: () => void;
    style?: StyleProp<ViewStyle>;
};

export function ArticleCard({ article, index, onPress, onLongPress, style }: ArticleCardProps) {
    const unread = !article.dateRead;
    const [expanded, setExpanded] = useState(false);
    const updateNote = useArticleStore((s) => s.updateNote);
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });

    const tabPressed = () => {
        if (unread) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded((e) => !e);
    }

    function editNote() {
        Alert.prompt(
            'Edit note',
            undefined,
            (text) => updateNote(article.id, text),
            'plain-text',
            article.note ?? ''
        );
    }

    if (!fontsLoaded) return null;

    return (
        <Pressable onPress={onPress} onLongPress={onLongPress} style={[styles.wrapper, style]}>
            {unread &&
                <View style={styles.paper} />
            }
            <Pressable style={styles.tab} onPress={tabPressed} hitSlop={12} />
            <ImageBackground
                source={article.imageUrl ? { uri: article.imageUrl } : null}
                contentFit="cover"
                recyclingKey={article.id}
                style={[styles.body, !article.imageUrl && styles.bodyFallback]}
                imageStyle={styles.backgroundImage}
            >
                {article.imageUrl && <View pointerEvents="none" style={styles.imageOverlay} />}
                <View style={styles.bodyContent}>
                    <Text numberOfLines={2} style={{ color: Palette.white, fontFamily: 'GiveYouGlory_400Regular', fontSize: 25, lineHeight: 35, }}>{article.title}</Text>
                    <Text style={{ color: Palette.lightGreen, marginTop: 4, fontFamily: 'GrapeNuts_400Regular', fontSize: 20 }}>
                        Added {formatDistanceToNow(new Date(article.dateAdded), { addSuffix: true })}
                    </Text>
                    {expanded && !unread && (
                        <View>
                            <Text style={{ color: 'white', fontFamily: 'BethEllen_400Regular', }}>{article.note ?? 'No note yet.'}</Text>
                            <Pressable onPress={editNote}><Text style={{ color: 'white', fontFamily: 'GiveYouGlory_400Regular', fontSize: 18, paddingTop: 10, }}>Edit</Text></Pressable>
                        </View>
                    )}
                </View>
            </ImageBackground>
        </Pressable>
    );
}

const TAB_HEIGHT = 22;
const OVERLAP = 44;

const styles = StyleSheet.create({
    wrapper: {
        marginTop: -OVERLAP,
        paddingTop: TAB_HEIGHT,
    },
    paper: {
        position: 'absolute',
        top: 12,
        left: 96,
        right: 20,
        height: 30,
        backgroundColor: Palette.white,
    },
    tab: {
        position: 'absolute',
        top: 0,
        left: 16,
        width: 80,
        backgroundColor: Palette.yellow,
        height: TAB_HEIGHT + 6,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    body: {
        minHeight: 110,
        borderRadius: 14,
        padding: 16,
        paddingBottom: OVERLAP + 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: -2 },
    },
    bodyFallback: {
        backgroundColor: Palette.lightGreen,
    },
    backgroundImage: {
        borderRadius: 14,
    },
    imageOverlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(0, 0, 0, 0.52)',
    },
    bodyContent: {
        zIndex: 1,
    },
    title: {
        fontSize: 17,
        fontWeight: '600',
    },
});