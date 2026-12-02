import { Pressable, Text, View, StyleSheet, LayoutAnimation, Alert } from 'react-native';
import { Article } from '@/types/article';
import { useState } from 'react';
import { useArticleStore } from '@/store/useArticleStore';
import { formatDistanceToNow} from 'date-fns';

import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'

type ArticleCardProps = {
    article: Article;
    index: number;
    onPress: () => void;
    onLongPress: () => void;
};

export function ArticleCard({ article, index, onPress, onLongPress }: ArticleCardProps) {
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
        <Pressable onPress={onPress} onLongPress={onLongPress} style={styles.wrapper}>
            {unread &&
                <View style={styles.paper} />
            }
            <Pressable style={styles.tab} onPress={tabPressed} hitSlop={12} />
            <View style={[styles.body, expanded && styles.bodyExpanded]}>
                <Text style={{ color: 'white', fontWeight: '600', }}>{article.title}</Text>
                <Text style={{ color: '#e3e2e2', marginTop: 4 }}>
                    Added {formatDistanceToNow(new Date(article.dateAdded), { addSuffix: true })}
                </Text>
                {expanded && !unread && (
                    <View>
                        <Text style={{ color: 'white', }}>{article.note ?? 'No note yet.'}</Text>
                        <Pressable onPress={editNote}><Text style={{ color: 'white', }}>Edit</Text></Pressable>
                    </View>
                )}
            </View>
        </Pressable>
    );
}

const TAB_HEIGHT = 22;

const styles = StyleSheet.create({
    wrapper: {
        marginTop: -44,
        paddingTop: TAB_HEIGHT,
    },
    paper: {
        position: 'absolute',
        top: 12,
        left: 96,
        right: 20,
        height: 30,
        backgroundColor: '#BDBDBD',
    },
    tab: {
        position: 'absolute',
        top: 0,
        left: 16,
        width: 80,
        backgroundColor: 'blue',
        height: TAB_HEIGHT + 6,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    body: {
        minHeight: 110,
        borderRadius: 14,
        backgroundColor: 'navy',
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: -2 },
    },
    title: {
        fontSize: 17,
        fontWeight: '600',
    },
    bodyExpanded: {
        paddingBottom: 60,
    },
});