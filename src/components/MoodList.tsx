import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MoodEntry } from '../types';
import { MoodEntryCard } from './MoodEntryCard';
import { Modal } from './Modal';
import { FileText } from 'lucide-react';

interface MoodListProps {
    entries: MoodEntry[];
    onEdit: (entry: MoodEntry) => void;
    onDelete: (id: string) => void;
}

export const MoodList: React.FC<MoodListProps> = ({ entries, onEdit, onDelete }) => {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [entryToDelete, setEntryToDelete] = useState<string | null>(null);
    const [entryDetails, setEntryDetails] = useState<{ date: string; moodLevel: number } | null>(null);

    // Sort entries by date (newest first)
    const sortedEntries = [...entries].sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA;
    });

    React.useEffect(() => {
        if (entryToDelete) {
            const entry = entries.find(e => e.id === entryToDelete);
            if (entry) {
                setEntryDetails({
                    date: new Date(entry.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    }),
                    moodLevel: entry.moodLevel
                });
            }
        } else {
            setEntryDetails(null);
        }
    }, [entryToDelete, entries]);

    const handleDeleteClick = (id: string) => {
        setEntryToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (entryToDelete) {
            onDelete(entryToDelete);
            setEntryToDelete(null);
        }
        setIsDeleteModalOpen(false);
    };

    const cancelDelete = () => {
        setEntryToDelete(null);
        setIsDeleteModalOpen(false);
    };

    return (
        <motion.div
            className="space-y-4 max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <motion.div
                className="flex items-center justify-center mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <motion.h2
                        className="text-2xl lg:text-3xl font-bold text-gray-900 mt-9"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                    >
                        Recent Moods
                    </motion.h2>
                    <motion.span
                        className="text-sm text-gray-500"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                    >
                        {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
                    </motion.span>
                </motion.div>
            </motion.div>

            {entries.length === 0 ? (
                <motion.div
                    className="flex justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="text-center py-4 max-w-lg">
                        <div className="mx-auto w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                            <FileText className="w-12 h-12 text-pink-500" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Lets get started!</h3>
                        <p className="text-gray-600 mb-6">
                            Add your first mood entry and take the first step toward emotional clarity.
                        </p>
                    </div>
                </motion.div>
            ) : (
                <>
                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <motion.div
                            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl px-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: 0.3, staggerChildren: 0.1 }}
                        >
                            {sortedEntries.map((entry, index) => (
                                <motion.div
                                    key={entry.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.1 * index,
                                        type: "spring",
                                        stiffness: 100,
                                        damping: 10
                                    }}
                                    whileHover={{
                                        scale: 1.03,
                                        transition: { duration: 0.2 }
                                    }}
                                >
                                    <MoodEntryCard
                                        entry={entry}
                                        onEdit={onEdit}
                                        onDelete={handleDeleteClick}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="mt-8 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <motion.p
                            className="text-sm text-gray-500 mb-12 mt-12"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                        >
                            Keep up the great work! Consistent tracking helps build self-awareness.
                        </motion.p>
                    </motion.div>
                </>
            )}

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={cancelDelete}
                title="Confirm Deletion"
            >
                <motion.div
                    className="p-4"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="flex items-center justify-center mb-4">
                        <div className="bg-rose-100 rounded-full p-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                    </div>
                    <p className="mb-4 text-gray-700 text-center">
                        Are you sure you want to delete this mood entry?
                    </p>

                    {entryDetails && (
                        <div className="mb-4 text-center">
                            <p className="text-sm text-gray-600">
                                Entry from <span className="font-semibold">{entryDetails.date}</span> with mood level <span className="font-semibold">{entryDetails.moodLevel}</span>
                            </p>
                        </div>
                    )}

                    <p className="text-sm text-gray-500 text-center mb-2">
                        This action cannot be undone.
                    </p>
                    <div className="flex justify-center space-x-4 mt-6">
                        <motion.button
                            onClick={cancelDelete}
                            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition font-medium cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Cancel
                        </motion.button>
                        <motion.button
                            onClick={confirmDelete}
                            className="px-5 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition font-medium cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Delete
                        </motion.button>
                    </div>
                </motion.div>
            </Modal>
        </motion.div>
    );
};
