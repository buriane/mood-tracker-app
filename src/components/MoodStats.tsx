import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calendar, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import { MoodEntry } from '../types';
import { calculateMoodStats, getMoodEmoji, getMoodText } from '../utils';
import { BarChart3 } from 'lucide-react';

interface MoodStatsProps {
    entries: MoodEntry[];
}

export const MoodStats: React.FC<MoodStatsProps> = ({ entries }) => {
    const [chartView, setChartView] = useState<'weekly' | 'monthly'>('weekly');

    const stats = calculateMoodStats(entries);

    if (entries.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
                <div className="text-pink-500 mb-4 flex justify-center">
                    <BarChart3 className="w-16 h-16" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Statistics Yet</h3>
                <p className="text-gray-600">Add some mood entries to see your trends and insights!</p>
            </div>
        );
    }

    const formatChartData = (trend: { date: string; mood: number }[]) => {
        return trend
            .filter(item => item.mood > 0)
            .map(item => ({
                date: new Date(item.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                }),
                mood: Number(item.mood.toFixed(1))
            }));
    };

    const weeklyData = formatChartData(stats.weeklyTrend);
    const monthlyData = formatChartData(stats.monthlyTrend);

    const currentData = chartView === 'weekly' ? weeklyData : monthlyData;

    const moodDistribution = [1, 2, 3, 4, 5].map(level => ({
        mood: getMoodText(level),
        emoji: getMoodEmoji(level),
        count: entries.filter(entry => entry.moodLevel === level).length,
        level
    }));

    return (
        <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Statistics Cards */}
            <motion.div
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, staggerChildren: 0.1 }}
            >
                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <div className="flex items-center">
                        <div className="p-2 bg-pink-100 rounded-lg">
                            <Calendar className="w-6 h-6 text-pink-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Entries</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalEntries}</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <div className="flex items-center">
                        <div className="p-2 bg-pink-100 rounded-lg">
                            <span className="text-2xl">{getMoodEmoji(Math.round(stats.averageMood))}</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Average Mood</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.averageMood.toFixed(1)}</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <div className="flex items-center">
                        <div className="p-2 bg-rose-100 rounded-lg">
                            <span className="text-2xl">{getMoodEmoji(stats.mostFrequentMood)}</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Most Common</p>
                            <p className="text-lg font-bold text-gray-900">{getMoodText(stats.mostFrequentMood)}</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <div className="flex items-center">
                        <div className="p-2 bg-rose-100 rounded-lg">
                            <Flame className="w-6 h-6 text-rose-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Current Streak</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.currentStreak}</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Charts Section */}
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                {/* Mood Trend Chart */}
                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-6"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">Mood Trend</h3>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setChartView('weekly')}
                                className={`px-3 py-1 text-sm rounded-md transition-colors ${chartView === 'weekly'
                                    ? 'bg-pink-100 text-pink-700'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                7 Days
                            </button>
                            <button
                                onClick={() => setChartView('monthly')}
                                className={`px-3 py-1 text-sm rounded-md transition-colors ${chartView === 'monthly'
                                    ? 'bg-pink-100 text-pink-700'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                30 Days
                            </button>
                        </div>
                    </div>

                    {currentData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={currentData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis
                                    dataKey="date"
                                    fontSize={12}
                                    tick={{ fill: '#6B7280' }}
                                />
                                <YAxis
                                    domain={[1, 5]}
                                    fontSize={12}
                                    tick={{ fill: '#6B7280' }}
                                />
                                <Tooltip
                                    labelStyle={{ color: '#374151' }}
                                    contentStyle={{
                                        backgroundColor: '#F9FAFB',
                                        border: '1px solid #E5E7EB',
                                        borderRadius: '6px'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="mood"
                                    stroke="#EC4899"
                                    strokeWidth={2}
                                    dot={{ fill: '#EC4899', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, stroke: '#EC4899', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-200 flex items-center justify-center text-gray-500">
                            No data for selected period
                        </div>
                    )}
                </motion.div>

                {/* Mood Distribution Chart */}
                <motion.div
                    className="bg-white rounded-lg shadow-sm border p-6"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Mood Distribution</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={moodDistribution}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="emoji"
                                fontSize={12}
                                tick={{ fill: '#6B7280' }}
                            />
                            <YAxis
                                fontSize={12}
                                tick={{ fill: '#6B7280' }}
                            />
                            <Tooltip
                                labelFormatter={(value, payload) => {
                                    const item = payload?.[0]?.payload;
                                    return item ? `${item.emoji} ${item.mood}` : value;
                                }}
                                labelStyle={{ color: '#374151' }}
                                contentStyle={{
                                    backgroundColor: '#F9FAFB',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: '6px'
                                }}
                            />
                            <Bar
                                dataKey="count"
                                fill="#EC4899"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};
