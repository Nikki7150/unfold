import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useShareIntentContext } from 'expo-share-intent';
import { getArticleDetails } from '@/utils/getArticleDetails';
import { useArticleStore } from '@/store/useArticleStore';
import { ArticleCard } from '@/components/article-card';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Palette } from '@/constants/palette';

import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { GlassCard } from '@/components/glass-card';

export default function ShareIntentScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { shareIntent, resetShareIntent } = useShareIntentContext();
    const addArticle = useArticleStore((s) => s.addArticle);
    const hasUrl = useArticleStore((s) => s.hasUrl);
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });

    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState<string | null>(null);
    const [url, setUrl] = useState<string | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!shareIntent.webUrl) return;
        const sharedUrl = shareIntent.webUrl;
        async function fetchDetails() {
            const fetchedTitle = await getArticleDetails(sharedUrl);
            setTitle(fetchedTitle.title || fetchedTitle.url);
            setUrl(fetchedTitle.url);
            setImageUrl(fetchedTitle.imageUrl);
            setLoading(false);
        }
        fetchDetails();
    }, [shareIntent.webUrl]);

    function goHome() {
        resetShareIntent();
        router.replace('/');
    }

    function handleAdd() {
        if (!title || !url) return;
        console.log("IMAGE:", imageUrl);
        addArticle({ title, url, imageUrl });
        goHome();
    }

    const cleanUrl = url?.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];

    const body = loading ? (
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <ActivityIndicator />
            <Text>Fetching article details...</Text>
        </View>
    ) : url && hasUrl(url) ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 10, }}>
            <Text  style={{ fontFamily: 'BethEllen_400Regular', fontSize: 20, color: Palette.yellow, textAlign: 'center', }}>This article is already in your collection. </Text>
            <GlassCard style={styles.addButton}>
                <Pressable onPress={goHome}>
                    <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, color: Palette.lightGreen, }}>Go Home</Text>
                </Pressable>
            </GlassCard>
        </View>
    ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 10, }}>
            {imageUrl ? (
                <Image
                    source={imageUrl}
                    contentFit="cover"
                    style={styles.articleImage}
                />
            ) : (
                <View style={[styles.articleImage, styles.imageFallback]} />
            )}
            <Text style={styles.articleTitle}>{title}</Text>
            <Text style={styles.articleUrl}>{cleanUrl}</Text>
            <GlassCard style={styles.addButton}>
                <Pressable onPress={handleAdd}>
                    <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, color: Palette.lightGreen, }}>Add to Collection</Text>
                </Pressable>
            </GlassCard>
            <Pressable onPress={goHome} style={styles.cancelButton}>
                <Text style={{ fontFamily: 'GrapeNuts_400Regular', fontSize: 20, color: Palette.darkerGreen, }}>Cancel</Text>
            </Pressable>
        </View>
    )

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
            {body}
        </View>
    );
}

const styles = StyleSheet.create({
    articleImage: {
        width: '100%',
        aspectRatio: 16 / 9,
        borderRadius: 16,
    },
    imageFallback: {
        backgroundColor: Palette.lightGreen,
    },
    sheet: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    articleTitle: {
        fontFamily: 'BethEllen_400Regular',
        fontSize: 20,
    },
    articleUrl: {
        fontFamily: 'GiveYouGlory_400Regular',
        fontSize: 15,
    },
    addButton: {
        padding: 15, 
        backgroundColor: Palette.darkerGreen,
        borderRadius: 10,
    },
    cancelButton: {
        padding: 15, 
        borderColor: '#1d3325bf',
        borderWidth: 2,
        borderRadius: 10,
    },
})