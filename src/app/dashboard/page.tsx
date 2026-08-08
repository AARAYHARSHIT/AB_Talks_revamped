"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { userProfile, getChallengeByDay } from "@/lib/mockData";
import { Flame, CheckCircle, Moon, Trophy, Target, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const [isLateNight, setIsLateNight] = useState(false);
  const currentDayId = 12; // Hardcoded for this challenge
  const todayChallenge = getChallengeByDay(currentDayId);

  useEffect(() => {
    // We only set this client-side after mount to avoid hydration mismatch,
    // and using setTimeout defers the setState to avoid synchronous setState warnings in strict mode
    const timer = setTimeout(() => {
      const hour = new Date().getHours();
      setIsLateNight(hour >= 22 || hour < 6);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header & Night Owl Mode Greeting */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-blue-500 overflow-hidden relative">
              <Image src={userProfile.avatarUrl} alt="Avatar" fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {userProfile.name}</h1>
              <p className="text-gray-400 font-mono text-sm">{userProfile.handle}</p>
            </div>
          </div>

          {/* Thoughtful Idea: Night Owl Encouragement */}
          {isLateNight && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 bg-indigo-900/30 text-indigo-300 px-4 py-2 rounded-full border border-indigo-500/30"
            >
              <Moon className="w-5 h-5" />
              <span className="text-sm font-medium">Late night grind? Keep it up!</span>
            </motion.div>
          )}
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
            <Flame className="w-8 h-8 text-orange-500 mb-2" />
            <div className="text-3xl font-black">{userProfile.currentStreak > 0 ? userProfile.currentStreak : "0"}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Day Streak</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
            <Target className="w-8 h-8 text-blue-500 mb-2" />
            <div className="text-3xl font-black">{currentDayId}/60</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Challenge Day</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
            <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-3xl font-black">{userProfile.overallCompletion}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Completed</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
            <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-3xl font-black">{userProfile.standing}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Standing</div>
          </div>
        </div>

        {/* Today's Task Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-900/40 to-purple-900/20 border border-blue-500/30 rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Flame className="w-32 h-32" />
          </div>

          <div className="relative z-10">
            <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold tracking-wide uppercase mb-4 border border-blue-500/30">
              Today&apos;s Mission — Day {currentDayId}
            </div>

            <h2 className="text-3xl font-bold mb-3">{todayChallenge?.title}</h2>
            <p className="text-gray-300 max-w-2xl mb-8 leading-relaxed">
              {todayChallenge?.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/day/${currentDayId}`}
                className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                View Challenge & Submit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Empty State / First Day Edge Case Handling */}
        {userProfile.currentStreak === 0 && (
          <div className="bg-gray-900/50 border border-dashed border-gray-700 rounded-2xl p-6 text-center">
            <p className="text-gray-400">Welcome to Day 1! Complete today&apos;s challenge to start your streak.</p>
          </div>
        )}

      </div>
    </div>
  );
}
