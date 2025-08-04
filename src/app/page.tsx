'use client';

import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Modal } from '../components/Modal';
import { AddMoodForm } from '../components/AddMoodForm';
import { EditMoodForm } from '../components/EditMoodForm';
import { MoodList } from '../components/MoodList';
import { MoodStats } from '../components/MoodStats';
import SplashScreen from '../components/SplashScreen';
import { useMoodStore } from '../stores/moodStore';
import { MoodEntry } from '../types';
import { motion } from 'framer-motion';

export default function Home() {
  const { entries, addEntry, updateEntry, deleteEntry } = useMoodStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleAddMood = (data: { date: string; moodLevel: 1 | 2 | 3 | 4 | 5; note?: string }) => {
    try {
      addEntry(data);
      setIsAddModalOpen(false);
    } catch (error) {
      throw error;
    }
  };

  const handleEditMood = (id: string, data: { date: string; moodLevel: 1 | 2 | 3 | 4 | 5; note?: string }) => {
    try {
      updateEntry(id, data);
      setIsEditModalOpen(false);
      setSelectedEntry(null);
    } catch (error) {
      throw error;
    }
  };

  const handleEditClick = (entry: MoodEntry) => {
    setSelectedEntry(entry);
    setIsEditModalOpen(true);
  };

  const handleDeleteMood = (id: string) => {
    deleteEntry(id);
  };

  const handleCloseModals = () => {
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedEntry(null);
  };

  if (isLoading) {
    return <SplashScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <Layout onAddMoodClick={() => setIsAddModalOpen(true)}>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-2xl lg:text-3xl font-bold text-gray-900 mb-9 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Your Mood Insights
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MoodStats entries={entries} />
          </motion.div>
        </motion.div>

        {/* Mood Entries Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <MoodList
              entries={entries}
              onEdit={handleEditClick}
              onDelete={handleDeleteMood}
            />
          </motion.div>
        </motion.div>

        {/* Add Mood Modal */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={handleCloseModals}
          title="Add New Mood Entry"
        >
          <AddMoodForm
            onSubmit={handleAddMood}
            onCancel={handleCloseModals}
          />
        </Modal>

        {/* Edit Mood Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={handleCloseModals}
          title="Edit Mood Entry"
        >
          {selectedEntry && (
            <EditMoodForm
              entry={selectedEntry}
              onSubmit={handleEditMood}
              onCancel={handleCloseModals}
            />
          )}
        </Modal>
      </motion.div>
    </Layout>
  );
}
