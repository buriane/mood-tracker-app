import { create } from 'zustand';
import { MoodEntry, MoodStore } from '../types';
import { generateId } from '../utils';

const STORAGE_KEY = 'mood-tracker-entries';

/**
 * Check if a date already has an entry (same day)
 */
const isSameDay = (date1: Date, date2: Date): boolean => {
    return date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate();
};

/**
 * Check if there's already an entry for the given date
 */
const hasEntryForDate = (entries: MoodEntry[], date: Date): MoodEntry | null => {
    return entries.find(entry => isSameDay(new Date(entry.date), date)) || null;
};

/**
 * Load entries from localStorage with error handling
 */
const loadFromLocalStorage = (): MoodEntry[] => {
    try {
        if (typeof window === 'undefined') return [];

        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];

        const parsed = JSON.parse(stored);

        return parsed.map((entry: Partial<MoodEntry>) => ({
            ...entry,
            createdAt: new Date(entry.createdAt || new Date()),
            updatedAt: new Date(entry.updatedAt || new Date())
        })) as MoodEntry[];
    } catch (error) {
        console.error('Error loading mood entries from localStorage:', error);
        return [];
    }
};

/**
 * Save entries to localStorage with error handling
 */
const saveToLocalStorage = (entries: MoodEntry[]): void => {
    try {
        if (typeof window === 'undefined') return;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
        console.error('Error saving mood entries to localStorage:', error);
    }
};

export const useMoodStore = create<MoodStore>((set, get) => ({
    entries: [],

    addEntry: (entryData) => {
        const { entries } = get();
        const entryDate = new Date(entryData.date);

        // Check if there's already an entry for this date
        const existingEntry = hasEntryForDate(entries, entryDate);
        if (existingEntry) {
            throw new Error(`You already have a mood entry for ${entryDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })}. Only one mood entry per day is allowed.`);
        }

        const newEntry: MoodEntry = {
            ...entryData,
            id: generateId(),
            createdAt: new Date(),
            updatedAt: new Date()
        };

        set((state) => {
            const updatedEntries = [...state.entries, newEntry];
            saveToLocalStorage(updatedEntries);
            return { entries: updatedEntries };
        });
    },

    updateEntry: (id, updates) => {
        set((state) => {
            if (updates.date) {
                const entryDate = new Date(updates.date);
                const existingEntry = hasEntryForDate(state.entries, entryDate);

                if (existingEntry && existingEntry.id !== id) {
                    throw new Error(`You already have a mood entry for ${entryDate.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}. Only one mood entry per day is allowed.`);
                }
            }

            const updatedEntries = state.entries.map((entry) =>
                entry.id === id
                    ? { ...entry, ...updates, updatedAt: new Date() }
                    : entry
            );
            saveToLocalStorage(updatedEntries);
            return { entries: updatedEntries };
        });
    },

    deleteEntry: (id) => {
        set((state) => {
            const updatedEntries = state.entries.filter((entry) => entry.id !== id);
            saveToLocalStorage(updatedEntries);
            return { entries: updatedEntries };
        });
    },

    loadFromStorage: () => {
        const entries = loadFromLocalStorage();
        set({ entries });
    },

    saveToStorage: () => {
        const { entries } = get();
        saveToLocalStorage(entries);
    }
}));

if (typeof window !== 'undefined') {
    useMoodStore.getState().loadFromStorage();
}
