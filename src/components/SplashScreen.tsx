"use client";

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => onComplete(), 300);
                    return 100;
                }
                return prev + 5;
            });
        }, 100);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50">
            <div className="flex items-center space-x-3 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 rounded-2xl shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-300 animate-pulse">
                    <Heart className="w-8 h-8 text-white fill-current" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Mood Tracker
                </span>
            </div>

            <div className="flex flex-col items-center space-y-4">
                <div className="relative h-1.5 w-56 bg-pink-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-full transition-all duration-300 ease-out transform origin-left"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <p className="text-sm text-pink-600 font-medium animate-fade-in">
                    {progress < 30 ? "Loading application..." :
                        progress < 60 ? "Preparing your mood data..." :
                            progress < 90 ? "Almost ready..." :
                                "Welcome to your mood journey!"}
                </p>
            </div>
        </div>
    );
}
