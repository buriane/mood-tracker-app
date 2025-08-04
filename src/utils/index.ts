import { MoodEntry } from '../types';

/**
 * Format a date object to YYYY-MM-DD string
 */
export const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
};

/**
 * Get emoji representation for mood level
 */
export const getMoodEmoji = (level: number): string => {
    const emojiMap: Record<number, string> = {
        1: '😢',
        2: '😟',
        3: '😐',
        4: '😊',
        5: '😃'
    };
    return emojiMap[level] || '😐';
};

/**
 * Get Tailwind color class for mood level
 */
export const getMoodColor = (level: number): string => {
    const colorMap: Record<number, string> = {
        1: 'text-rose-600 bg-rose-50 border-rose-200',
        2: 'text-pink-500 bg-pink-50 border-pink-200',
        3: 'text-pink-400 bg-pink-50 border-pink-200',
        4: 'text-rose-400 bg-rose-50 border-rose-200',
        5: 'text-pink-600 bg-pink-50 border-pink-200'
    };
    return colorMap[level] || 'text-gray-500 bg-gray-50 border-gray-200';
};

/**
 * Generate a unique ID using timestamp and random number
 */
export const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get mood level text description
 */
export const getMoodText = (level: number): string => {
    const textMap: Record<number, string> = {
        1: 'Very Sad',
        2: 'Sad',
        3: 'Neutral',
        4: 'Happy',
        5: 'Very Happy'
    };
    return textMap[level] || 'Unknown';
};

/**
 * Parse date string to Date object
 */
export const parseDate = (dateString: string): Date => {
    return new Date(dateString + 'T00:00:00');
};

/**
 * Calculate mood statistics from entries
 */
export const calculateMoodStats = (entries: MoodEntry[]) => {
    if (entries.length === 0) {
        return {
            totalEntries: 0,
            averageMood: 0,
            mostFrequentMood: 3,
            currentStreak: 0,
            weeklyTrend: [],
            monthlyTrend: []
        };
    }

    const averageMood = entries.reduce((sum, entry) => sum + entry.moodLevel, 0) / entries.length;

    const moodCounts = entries.reduce((counts, entry) => {
        counts[entry.moodLevel] = (counts[entry.moodLevel] || 0) + 1;
        return counts;
    }, {} as Record<number, number>);

    const mostFrequentMood = Object.entries(moodCounts).reduce((a, b) =>
        moodCounts[parseInt(a[0])] > moodCounts[parseInt(b[0])] ? a : b
    )[0];

    const sortedEntries = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    let currentStreak = 0;
    const today = new Date();
    const checkDate = new Date(today);

    for (const entry of sortedEntries) {
        const entryDate = new Date(entry.date);
        if (formatDate(entryDate) === formatDate(checkDate)) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    const weeklyTrend = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);
        const dayEntries = entries.filter(entry => entry.date === dateStr);
        const avgMood = dayEntries.length > 0
            ? dayEntries.reduce((sum, entry) => sum + entry.moodLevel, 0) / dayEntries.length
            : 0;
        weeklyTrend.push({ date: dateStr, mood: avgMood });
    }

    const monthlyTrend = [];
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);
        const dayEntries = entries.filter(entry => entry.date === dateStr);
        const avgMood = dayEntries.length > 0
            ? dayEntries.reduce((sum, entry) => sum + entry.moodLevel, 0) / dayEntries.length
            : 0;
        monthlyTrend.push({ date: dateStr, mood: avgMood });
    }

    return {
        totalEntries: entries.length,
        averageMood: Math.round(averageMood * 10) / 10,
        mostFrequentMood: parseInt(mostFrequentMood),
        currentStreak,
        weeklyTrend,
        monthlyTrend
    };
};
