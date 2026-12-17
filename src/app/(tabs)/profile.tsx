import { View, Text, StyleSheet } from 'react-native';
import { useArticleStore } from '@/store/useArticleStore';
import { getStreak } from '@/utils/streak';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFonts, BethEllen_400Regular } from '@expo-google-fonts/beth-ellen'
import { GiveYouGlory_400Regular, } from '@expo-google-fonts/give-you-glory'
import { GrapeNuts_400Regular } from '@expo-google-fonts/grape-nuts'
import { Palette } from '@/constants/palette';

export default function ProfileScreen() {
    const articles = useArticleStore((s) => s.articles);
    const [fontsLoaded] = useFonts({ BethEllen_400Regular, GiveYouGlory_400Regular, GrapeNuts_400Regular });

    const streak = getStreak(articles);
    const totalRead = articles.filter((article) => article.dateRead).length;
    const savedUnread = articles.filter((article) => !article.dateRead).length;

    const reminderHour = useSettingsStore((s) => s.reminderHour);
    const reminderMinute = useSettingsStore((s) => s.reminderMinute);
    const setReminderTime = useSettingsStore((s) => s.setReminderTime);
    const pickerValue = new Date();
    pickerValue.setHours(reminderHour, reminderMinute, 0, 0);

    if (!fontsLoaded) return null;

    return (
        <View style={styles.profileView}>
            <Text style={styles.profileHeading}>Profile</Text>
            <Text>Current streak: {streak}</Text>
            <Text>Articles read: {totalRead}</Text>
            <Text>Saved but unread: {savedUnread}</Text>
            <Text>Daily Reminder</Text>
            <DateTimePicker
                value={pickerValue}
                mode='time'
                display='compact'
                onValueChange={(event, date) => {
                    if (date) {
                        setReminderTime(date.getHours(), date.getMinutes());
                    }
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    profileView: {
        padding: 20,
        flex: 1, 
        paddingTop: 60,
        backgroundColor: Palette.lightGreen,
    },
    profileHeading: {
        fontFamily: 'BethEllen_400Regular',
        lineHeight: 100,
        fontSize: 48,
        color: Palette.darkGreen,
    },
    
});