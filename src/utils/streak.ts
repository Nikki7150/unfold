import { format, subDays, startOfWeek } from "date-fns";
import { Article } from "@/types/article";

const dayKey = (d: Date) => format(d, 'yyyy-MM-dd');
const weekKey = (d: Date) => dayKey(startOfWeek(d, { weekStartsOn: 1 }));

export function getStreakInfo(articles: Article[] = [], today: Date = new Date()) {
    const readDays = new Set(
        articles
            .filter((a): a is Article & { dateRead: string } => a.dateRead !== null)
            .map((a) => dayKey(new Date(a.dateRead)))
    );
    const usedFreezeWeeks =  new Set<string>();
    let streak = 0;
    let day = today;
    if (!readDays.has(dayKey(day))) day = subDays(day, 1);
    while (true) {
        const currentDay = dayKey(day);
        if (readDays.has(currentDay)) {
            streak += 1;
        } else {
            const currentWeek = weekKey(day);
            const prevDayHasRead = readDays.has(dayKey(subDays(day, 1)));
            if (!usedFreezeWeeks.has(currentWeek) && prevDayHasRead) {
                usedFreezeWeeks.add(currentWeek);
            } else {
                break;
            }
        }
        day = subDays(day, 1);
    }
    return { streak, usedFreezeWeeks };
}

export function getStreak(articles: Article[], today: Date = new Date()): number {
    return getStreakInfo(articles, today).streak;
}

export function getCircleCount(streak: number): number {
    if (streak <= 0) {
        return 0;
    }
    return ((streak - 1) % 7) + 1;
}

export function getFreezesLeft(articles: Article[], today: Date = new Date()): number {
    const { usedFreezeWeeks } = getStreakInfo(articles, today);
    return usedFreezeWeeks.has(weekKey(today)) ? 0 : 1;
}