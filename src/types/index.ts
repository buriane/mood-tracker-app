export interface MoodEntry {
    id: string;
    date: string;
    moodLevel: 1 | 2 | 3 | 4 | 5;
    note?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface MoodStore {
    entries: MoodEntry[];
    addEntry: (entry: Omit<MoodEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
    updateEntry: (id: string, updates: Partial<MoodEntry>) => void;
    deleteEntry: (id: string) => void;
    loadFromStorage: () => void;
    saveToStorage: () => void;
}

export interface MoodStats {
    totalEntries: number;
    averageMood: number;
    mostFrequentMood: number;
    currentStreak: number;
    weeklyTrend: { date: string; mood: number }[];
    monthlyTrend: { date: string; mood: number }[];
}
