"use client";

import Section from "./ui/Section";
import { Award, BadgeCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { skills, certificates } from "@/data/portfolio";

export default function Certificates() {
  return (
    <Section id="certificates" className="bg-white border-y border-slate-200">
      <div className="flex flex-col items-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Skills & Certificates
        </h2>
        <div className="h-1 w-20 bg-amber-500 rounded-full" />
        <p className="mt-4 text-slate-600 text-center max-w-xl">
          Continuous learning and professional development.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Skills Section */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <BadgeCheck className="text-amber-500" /> Technical & Soft Skills
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-200 hover:border-blue-200 hover:text-blue-900 hover:bg-blue-50 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="flex-[1.5]">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Award className="text-amber-500" /> Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certificates.map((cert, idx) => (
              <Link
                key={idx}
                href={`/certificates/${cert.slug}`}
                className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1 block"
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-200">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${cert.image})` }}
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-slate-900 mb-1 group-hover:text-blue-900 transition-colors line-clamp-2">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {cert.issuer} • {cert.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
