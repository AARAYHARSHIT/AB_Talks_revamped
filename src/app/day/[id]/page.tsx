"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getChallengeByDay } from "@/lib/mockData";
import { ArrowLeft, GitCommit, Link as LinkIcon, CheckCircle, AlertCircle, Calendar } from "lucide-react";

export default function ChallengeDay({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const dayId = parseInt(resolvedParams.id, 10);
  const challenge = getChallengeByDay(dayId);

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl || !linkedinUrl) {
      setError("Both GitHub and LinkedIn links are required to verify your proof of work.");
      return;
    }
    if (!githubUrl.includes("github.com") || !linkedinUrl.includes("linkedin.com")) {
      setError("Please provide valid GitHub and LinkedIn URLs.");
      return;
    }

    setError("");
    setIsSubmitted(true);
  };

  if (!challenge) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Challenge not found</h1>
          <Link href="/dashboard" className="text-blue-500 hover:underline">Return to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Navigation */}
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Challenge Details Header */}
        <div className="space-y-4 pb-8 border-b border-gray-800">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-900 text-gray-300 rounded-full text-xs font-bold tracking-wide uppercase border border-gray-800">
            <Calendar className="w-4 h-4" />
            Day {challenge.id}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{challenge.title}</h1>
        </div>

        {/* Brief */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-blue-400">The Brief</h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            {challenge.description}
          </p>
          <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-6">
            <h3 className="font-semibold text-blue-300 mb-2">Deliverable:</h3>
            <p className="text-blue-100/80">{challenge.deliverable}</p>
          </div>
        </div>

        {/* Submission Area */}
        <div className="pt-8">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            Submit Proof of Work
          </h2>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-900/20 border border-green-500/30 rounded-2xl p-8 text-center space-y-4"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 text-green-400 rounded-full mb-2">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-green-400">Streak Updated!</h3>
              <p className="text-gray-400">Awesome work. You&apos;ve completed Day {challenge.id}. See you tomorrow.</p>
              <div className="pt-4">
                <Link href="/dashboard" className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors inline-block">
                  Return to Dashboard
                </Link>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">

              {error && (
                <div className="flex items-center gap-2 bg-red-900/20 text-red-400 p-4 rounded-lg border border-red-500/20 text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <GitCommit className="w-4 h-4" />
                  GitHub Repository / Commit URL
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/username/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <LinkIcon className="w-4 h-4" />
                  LinkedIn Post URL
                </label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                Submit Day {challenge.id}
                <CheckCircle className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
