"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { HeartHandshake, Map, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-summer-50 via-summer-100 to-summer-200 overflow-hidden relative">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-summer-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-summer-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-summer-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-16 text-center lg:pt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl"
        >
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-summer-200/80 text-summer-900 border border-summer-300 backdrop-blur-sm shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-summer-500"></span>
              <span className="text-sm font-medium">Live Volunteer Coordination</span>
            </div>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl font-extrabold tracking-tight text-summer-950 sm:text-7xl mb-8">
            Connecting Help <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-summer-600 to-summer-400">
              Where It's Needed Most
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg text-summer-800 mb-10 max-w-2xl mx-auto leading-relaxed">
            A smart resource allocation platform designed for communities. Aggregate needs, prioritize critical issues, and seamlessly match volunteers with impactful tasks in real-time.
          </motion.p>

          <motion.div variants={itemVariants} className="flex justify-center gap-4">
            <Link href="/dashboard">
              <Button className="text-lg px-8 py-6 rounded-full shadow-xl" variant="primary">
                Launch Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-32 grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {[
            {
              title: "Identify Needs",
              desc: "Visualize scattered community data on an interactive heat map.",
              icon: Map,
            },
            {
              title: "Smart Matching",
              desc: "Automatically connect volunteers to tasks based on skills and location.",
              icon: HeartHandshake,
            },
            {
              title: "Track Impact",
              desc: "Monitor resolution rates and view real-time impact analytics.",
              icon: TrendingUp,
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-card rounded-3xl p-8 text-center hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-summer-200 mb-6 text-summer-600">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-summer-950 mb-3">{feature.title}</h3>
              <p className="text-summer-800">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
