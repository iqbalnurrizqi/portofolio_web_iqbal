"use client";

import Section from "./ui/Section";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { section } from "framer-motion/client";

export default function About() {
  const stats = [
    { icon: <GraduationCap />, label: "Major", value: "Development Economics" },
    { icon: <BookOpen />, label: "Focus", value: "Macroecon & Policy" },
    { icon: <Users />, label: "Organization", value: "Himpunan Mahasiswa" },
  ];

  return (
    <section
      id="about"
      className="bg-slate-50 border-y border-slate-200 text-black m-4 px-7 min-h-screen flex items-center justify-center"
    >
      <div className="flex flex-col md:flex-row gap-12 items-start opacity-100 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
        {/* Bio */}
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">About Me</h2>
            <div className="h-1 w-20 bg-amber-500 rounded-full" />
          </div>

          <div className="text-slate-600 leading-relaxed text-lg space-y-4">
            <p>
              I am a Development Economics student actively developing my
              analytical, managerial, and technological skills. I have
              experience in economic research, data processing, and involvement
              in cloud computing and machine learning-based projects through
              Bangkit Academy.
            </p>
            <p>
              My organizational background strengthens my communication,
              leadership, and team coordination skills. The combination of
              economic understanding, technical skills, and project management
              experience makes me adaptable, a quick learner, and ready to
              contribute in a dynamic work environment.
            </p>
          </div>

          <div className="pt-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <GraduationCap className="text-amber-500" /> Education
            </h3>
            <div className="space-y-6">
              {/* UB */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900">
                      Universitas Brawijaya
                    </h4>
                    <p className="text-blue-900 font-medium text-sm">
                      S1 Ekonomi Pembangunan
                    </p>
                  </div>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-900 px-3 py-1 rounded-full">
                    2022 - Now
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-2">GPA 3.46/4.0</p>
                <ul className="text-sm text-slate-600 list-disc ml-4 space-y-1">
                  <li>Analisis data kuantitatif & kualitatif</li>
                  <li>Mikro & Makro Ekonomi</li>
                  <li>Analisis kebijakan publik</li>
                  <li>Pemahaman dinamika pasar & industri</li>
                </ul>
              </div>

              {/* Bangkit */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900">
                      Bangkit Academy
                    </h4>
                    <p className="text-blue-900 font-medium text-sm">
                      Cloud Computing Cohort
                    </p>
                  </div>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-900 px-3 py-1 rounded-full">
                    Sep 2024 - Dec 2024
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-2">Study Independent</p>
                <ul className="text-sm text-slate-600 list-disc ml-4 space-y-1">
                  <li>Mendalami cloud infrastructure & server management</li>
                  <li>Menguasai konsep DevOps, SRE, & Machine Learning</li>
                  <li>Cloud Run Applications development</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
