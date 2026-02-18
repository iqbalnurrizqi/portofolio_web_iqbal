"use client";

import Section from "./ui/Section";
import { Mail, Linkedin, MapPin, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-16 pb-8">
      <Section className="py-0 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          <div>
            <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              Open for research collaborations, internships, and discussions about economic development.
            </p>
            <a 
              href="mailto:student@student.ub.ac.id" 
              className="inline-flex items-center gap-3 px-6 py-3 bg-amber-600 rounded-full font-medium hover:bg-amber-700 transition-colors"
            >
              <Mail size={18} />
              Send Email
            </a>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <MapPin className="text-amber-500" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Location</h4>
                <p className="text-slate-400">Faculty of Economics and Business<br/>Universitas Brawijaya, Malang</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
               {[Linkedin, Instagram].map((Icon, i) => (
                 <a key={i} href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-amber-500 transition-colors border border-white/10">
                   <Icon size={20} />
                 </a>
               ))}
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 Economics Portfolio. All rights reserved.</p>
          <p>Designed with Next.js & Tailwind</p>
        </div>
      </Section>
    </footer>
  );
}
