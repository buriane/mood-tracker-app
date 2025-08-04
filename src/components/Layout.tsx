"use client";

import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface LayoutProps {
    children: React.ReactNode;
    onAddMoodClick?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onAddMoodClick }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 relative overflow-hidden p-6">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="bg-orb bg-orb-1"></div>
                <div className="bg-orb bg-orb-2"></div>
            </div>

            <div className="relative z-10 pt-24 pb-8">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="mb-6 relative"
                        >
                            {/* App Logo */}
                            <div className="logo-container scale-150">
                                <div className="radar-ring"></div>
                                <div className="radar-ring"></div>
                                <div className="radar-ring"></div>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    animate={{ scale: 1 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 10,
                                        mass: 1
                                    }}
                                    className="w-20 h-20 bg-gradient-to-br from-red-400 via-pink-500 to-red-500 rounded-2xl shadow-lg flex items-center justify-center logo-pulse cursor-pointer"
                                >
                                    <Heart className="w-10 h-10 text-white" />
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* App Title */}
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 via-pink-500 to-red-400 bg-clip-text text-transparent tracking-tight leading-tight mt-12"
                        >
                            Mood Tracker
                        </motion.h1>

                        {/* Welcome Text */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="text-center mb-8"
                        >
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                How are you feeling today? Track your mood and build better emotional awareness.
                            </p>
                        </motion.div>

                        {/* Add Mood Button */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="mb-8"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={onAddMoodClick}
                                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-400 via-pink-500 to-red-500 hover:from-red-500 hover:via-pink-600 hover:to-red-600 text-white font-medium rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 cursor-pointer"
                            >
                                <Plus className="w-5 h-5 mr-2" />
                                Add New Mood
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
};