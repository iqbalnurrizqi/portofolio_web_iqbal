"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <Section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20"
    >
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Text Content */}
        <div className="flex-1 space-y-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm mb-4 border border-blue-100">
              Faculty of Economics and Business
            </span>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm mb-4 border border-blue-100">
              Department of Economics
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-slate-900">
              Shaping Economic <br />
              <span className="text-gradient">Futures & Policy</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Undergraduate Student at{" "}
              <span className="font-semibold text-slate-800">
                Universitas Brawijaya
              </span>
              . Passionate about macroeconomics, regional development, and
              public policy analysis.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-3.5 bg-blue-900 text-white font-medium rounded-full shadow-lg shadow-blue-900/25 hover:bg-blue-800 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="https://drive.google.com/file/d/18jceJr5wD7uGWS_F0uZEgWV29vAw-Upf/view?usp=sharing"
              className="px-8 py-3.5 bg-white text-slate-700 font-medium rounded-full border border-slate-200 hover:border-amber-500 hover:text-amber-600 transition-all flex items-center gap-2"
            >
              Download CV
              <Download size={18} />
            </a>
          </motion.div>
        </div>

        {/* Visual/Image Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 relative"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
            {/* Abstract Decorative Circles */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-amber-500 rounded-full opacity-20 blur-3xl animate-pulse" />

            {/* Image Placeholder (or Abstract Shape) */}
            <div className="relative w-full h-full rounded-2xl bg-white p-2 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border border-slate-100">
              <div className="w-full h-full bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center relative">
                {/* Placeholder for Student Photo */}
                <Image
                  src="/iqbal_photo.png"
                  alt="Student Photo"
                  fill
                  className="object-cover"
                />

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-blue-900/10 to-transparent" />
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">
                UB
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold">
                  University
                </p>
                <p className="text-sm font-bold text-slate-800">Brawijaya</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
