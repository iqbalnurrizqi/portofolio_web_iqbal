"use client";

import Section from "./ui/Section";
import { BadgeCheck, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Staff Ahli Research & Analyst",
      org: "Brawijaya ASEAN Society",
      date: "Mar 2023 - Feb 2024", // Assuming 1 year based on context, user said "Feb" without year, but usually 1 year tenure
      desc: "Berkontribusi dalam penyusunan 15+ artikel analisis terkait isu ASEAN, membuat program Snap Quiz, menulis konten untuk ASEAN Horizon Magazine, dan memimpin penyelenggaraan Brawijaya ASEAN Society Essay Competition.",
    },
    {
      title: "Staff Ahli Public Relation",
      org: "Young Entrepreneur Club",
      date: "Feb 2023 - Jan 2024",
      desc: "Mengembangkan dan menjaga hubungan dengan partner internal & eksternal, berkontribusi dalam program Company Visit, serta terlibat dalam pembuatan konten dan produksi podcast YEC Talk.",
    },
    {
      title: "Staff magang LPM Indikator",
      org: "LPM Indikator",
      date: "Sep 2022 - Des 2022",
      desc: "Mengembangkan Keterampilan Mengenai Critikal Thinking dan problem Solving"
    },
  ];

  return (
    <Section id="experience">
      <div className="flex flex-col items-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Experience & Achievements</h2>
        <div className="h-1 w-20 bg-amber-500 rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-8 md:pl-0">
            {/* Timeline Line (Desktop) */}
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
            
            <div className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
              
              {/* Date Badge */}
              <div className="w-full md:w-[45%] flex justify-start md:justify-end">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""} bg-blue-50 text-blue-900 text-sm font-semibold border border-blue-100`}>
                  <Calendar size={14} />
                  {exp.date}
                </div>
              </div>

              {/* Center Dot */}
              <div className="absolute left-0 md:left-[50%] w-4 h-4 rounded-full bg-amber-500 border-4 border-white shadow-sm z-10 md:-translate-x-1/2 mt-1 md:mt-0" />

              {/* Content Card */}
              <div className="w-full md:w-[45%] bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-slate-800 text-lg">{exp.title}</h3>
                  <BadgeCheck size={18} className="text-amber-500 mt-1 flex-shrink-0" />
                </div>
                <p className="text-blue-900 font-medium text-sm mb-3">{exp.org}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{exp.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
