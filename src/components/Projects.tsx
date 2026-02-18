"use client";

import Section from "./ui/Section";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: 'Capstone Project "DeRMA"',
      category: "Mobile Application",
      image: "https://placehold.co/600x400/1e3a8a/FFF?text=DeRMA+App", // Placeholder
      desc: "Memimpin tim 6 orang dalam pengembangan aplikasi, integrasi machine learning, cloud computing, dan mobile development. Melakukan survei user research (100+ responden) dan mengelola 1.000+ dataset untuk fitur deteksi tipe kulit.",
    },
    {
      title: "Digital Tech Adoption Research",
      category: "Academic Research (Skripsi)",
      image: "https://placehold.co/600x400/d97706/FFF?text=Economic+Research", // Placeholder
      desc: "Studi empiris berskala besar (N=4,862) menggunakan data Sakernas BPS 2024 tentang pengaruh adopsi teknologi digital terhadap pendapatan pekerja formal industri di Banten. Menggunakan analisis Stata 18 dan metode ekonometrika lanjut.",
    },
    {
      title: "Analyst Big Data",
      category: "Data Analytics",
      image: "https://placehold.co/600x400/FFF/d97706?text=Big+Data+Analysis", // Placeholder
      desc: "menganalisis data big data untuk keperluan bisnis seperti sales report, customer behavior, dan lainnya menggunakan software seperti tableau, loker studio, dan excel.",
    },
  ];

  return (
    <Section id="projects" className="bg-slate-50 border-y border-slate-200">
      <div className="flex flex-col items-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Latest Work</h2>
        <div className="h-1 w-20 bg-amber-500 rounded-full" />
        <p className="mt-4 text-slate-600 text-center max-w-xl">
          Selected academic papers, research projects, and initiatives.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="relative h-48 w-full overflow-hidden bg-slate-200">
              {/* Uses a simple div as placeholder for now if Image fails or to ensure layout */}
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors" />
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">{project.category}</span>
                <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {project.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
