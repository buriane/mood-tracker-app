import React from 'react';
import { MoodEntry } from '../types';
import { getMoodEmoji, getMoodColor, getMoodText } from '../utils';

interface MoodEntryCardProps {
    entry: MoodEntry;
    onEdit: (entry: MoodEntry) => void;
    onDelete: (id: string) => void;
}

export const MoodEntryCard: React.FC<MoodEntryCardProps> = ({ entry, onEdit, onDelete }) => {
    const handleDelete = () => {
        onDelete(entry.id);
    };

    const formatDisplayDate = (dateString: string) => {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (dateString === today.toISOString().split('T')[0]) {
            return 'Today';
        } else if (dateString === yesterday.toISOString().split('T')[0]) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            });
        }
    };

    return (
        <div className={`rounded-lg border-2 p-4 transition-all duration-200 hover:shadow-md ${getMoodColor(entry.moodLevel)}`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                        <span className="text-2xl">{getMoodEmoji(entry.moodLevel)}</span>
                        <div>
                            <h3 className="font-semibold text-gray-900">
                                {getMoodText(entry.moodLevel)}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {formatDisplayDate(entry.date)}
                            </p>
                        </div>
                    </div>

                    {entry.note && (
                        <p className="text-gray-700 text-sm mt-2 p-2 bg-white bg-opacity-50 rounded">
                            &ldquo;{entry.note}&rdquo;
                        </p>
                    )}
                </div>

                <div className="flex flex-col space-y-2 ml-4">
                    <button
                        onClick={() => onEdit(entry)}
                        className="p-1 text-gray-400 hover:text-pink-600 transition-colors duration-200"
                        title="Edit entry"
                    >
                        <svg className="w-5 h-5 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>

                    <button
                        onClick={handleDelete}
                        className="p-1 text-gray-400 hover:text-rose-600 transition-colors duration-200"
                        title="Delete entry"
                    >
                        <svg className="w-5 h-5 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};
