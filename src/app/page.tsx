"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2, Trophy, Clock } from "lucide-react";

// 3D Element representing consistency/streak
function StreakGem(props: Record<string, unknown>) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} {...props}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30 overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20 z-0" />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 pt-24 pb-12 flex flex-col items-center justify-center min-h-screen">

        {/* Hero Section */}
        <div className="text-center w-full max-w-2xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              Build your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Proof of Work.</span>
            </h1>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-gray-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            The 60-day coding challenge for Indian college students.
            Build something every day, maintain a public learning streak, and get noticed by top recruiters.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Start the Challenge
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        {/* 3D Visual Area */}
        <motion.div
          className="w-full h-[300px] md:h-[400px] mt-12 relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
          <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <StreakGem />
            <Environment preset="city" />
          </Canvas>
          <div className="absolute bottom-4 left-0 right-0 text-center text-sm text-gray-500 font-mono">
            Every day is a new facet.
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 w-full max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
            <Code2 className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Build Daily</h3>
            <p className="text-gray-400 text-sm">Commit code every single day. Practical, real-world tasks that actually matter.</p>
          </div>
          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
            <Trophy className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Public Streak</h3>
            <p className="text-gray-400 text-sm">Share on LinkedIn. Build a verified track record that recruiters can trust.</p>
          </div>
          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
            <Clock className="w-8 h-8 text-green-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Night Owl Friendly</h3>
            <p className="text-gray-400 text-sm">Tasks drop at midnight. Build after college hours when the world is quiet.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
