import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MoodEntry } from '../types';
import { getMoodEmoji } from '../utils';

interface EditMoodFormProps {
    entry: MoodEntry;
    onSubmit: (id: string, data: { date: string; moodLevel: 1 | 2 | 3 | 4 | 5; note?: string }) => void;
    onCancel: () => void;
}

export const EditMoodForm: React.FC<EditMoodFormProps> = ({ entry, onSubmit, onCancel }) => {
    const [date, setDate] = useState(entry.date);
    const [moodLevel, setMoodLevel] = useState<1 | 2 | 3 | 4 | 5>(entry.moodLevel);
    const [note, setNote] = useState(entry.note || '');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        setDate(entry.date);
        setMoodLevel(entry.moodLevel);
        setNote(entry.note || '');
    }, [entry]);

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};

        if (!date) {
            newErrors.date = 'Date is required';
        }

        if (!moodLevel) {
            newErrors.moodLevel = 'Please select a mood level';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            onSubmit(entry.id, {
                date,
                moodLevel,
                note: note.trim() || undefined
            });

            setShowSuccess(true);

            setTimeout(() => {
                setShowSuccess(false);
                onCancel();
            }, 1500);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            setErrors({ submit: errorMessage });
        } finally {
            setIsSubmitting(false);
        }
    };

    const moodOptions = [
        { level: 1 as const, label: 'Very Sad', color: 'hover:bg-red-100 border-red-200' },
        { level: 2 as const, label: 'Sad', color: 'hover:bg-orange-100 border-orange-200' },
        { level: 3 as const, label: 'Neutral', color: 'hover:bg-yellow-100 border-yellow-200' },
        { level: 4 as const, label: 'Happy', color: 'hover:bg-green-100 border-green-200' },
        { level: 5 as const, label: 'Very Happy', color: 'hover:bg-emerald-100 border-emerald-200' }
    ];

    if (showSuccess) {
        return (
            <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Mood Updated!</h3>
                <p className="text-gray-600">Your mood entry has been successfully updated.</p>
            </div>
        );
    }

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="space-y-4 md:space-y-6 p-1 md:p-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Date Input */}
            <div>
                <label htmlFor="edit-date" className="block text-sm font-medium text-gray-700 mb-2 text-start">
                    Date
                </label>
                <input
                    type="date"
                    id="edit-date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`w-full cursor-pointer px-3 py-3 md:py-2 border rounded-md shadow-sm text-gray-900 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 ${errors.date ? 'border-red-300' : 'border-gray-300'
                        }`}
                />
                {errors.date && (
                    <p className="mt-1 text-sm text-red-600">{errors.date}</p>
                )}
            </div>

            {/* Mood Level Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-3 text-start">
                    How were you feeling?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-3">
                    {moodOptions.map((option) => (
                        <label
                            key={option.level}
                            className={`cursor-pointer p-2 md:p-3 border-2 rounded-lg text-center transition-all duration-200 ${moodLevel === option.level
                                ? 'border-pink-500 bg-pink-50 ring-2 ring-pink-500 ring-opacity-20'
                                : `border-gray-200 ${option.color}`
                                }`}
                        >
                            <input
                                type="radio"
                                name="editMoodLevel"
                                value={option.level}
                                checked={moodLevel === option.level}
                                onChange={(e) => setMoodLevel(parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                                className="sr-only cursor-pointer"
                            />
                            <div className="text-xl md:text-2xl mb-1">{getMoodEmoji(option.level)}</div>
                            <div className="text-xs font-medium text-gray-700">{option.label}</div>
                        </label>
                    ))}
                </div>
                {errors.moodLevel && (
                    <p className="mt-2 text-sm text-red-600">{errors.moodLevel}</p>
                )}
            </div>

            {/* Note Input */}
            <div>
                <label htmlFor="edit-note" className="block text-sm font-medium text-gray-700 mb-2 text-start">
                    Note (optional)
                </label>
                <textarea
                    id="edit-note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What's on your mind? Any thoughts about your mood..."
                    className="w-full cursor-pointer px-3 py-3 md:py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 text-base md:text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    rows={3}
                    maxLength={25}
                />
                <p className="mt-1 text-xs text-gray-500 text-start">
                    {note.length}/25 characters
                </p>
            </div>

            {/* Submit Error Display */}
            {errors.submit && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-4 py-3 sm:py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 cursor-pointer"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-4 py-3 sm:py-2 text-sm font-medium text-white bg-pink-600 border border-transparent rounded-md shadow-sm hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 flex items-center justify-center cursor-pointer"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Updating...
                        </>
                    ) : (
                        'Update Mood'
                    )}
                </button>
            </div>
        </motion.form>
    );
};
