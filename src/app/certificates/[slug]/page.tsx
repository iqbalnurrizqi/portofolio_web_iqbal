import { certificates } from "@/data/portfolio";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar, Code2 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

// This function generates the static params for the dynamic routes
export function generateStaticParams() {
  return certificates.map((cert) => ({
    slug: cert.slug,
  }));
}

export default function CertificateDetail({
  params,
}: {
  params: { slug: string };
}) {
  const cert = certificates.find((c) => c.slug === params.slug);

  if (!cert) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 md:py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/#certificates"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-900 transition-colors mb-8 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Certificates
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {/* Header Image */}
          <div className="relative h-64 md:h-80 w-full bg-slate-100">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${cert.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
              <span className="inline-block px-3 py-1 bg-amber-500 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
                Certification
              </span>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight shadow-sm">
                {cert.title}
              </h1>
            </div>
          </div>

          <div className="p-6 md:p-10">
            {/* Metadata */}
            <div className="flex flex-wrap gap-6 mb-8 border-b border-slate-100 pb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900">
                  <AwardIcon />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">
                    Issuer
                  </p>
                  <p className="font-medium text-slate-900">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">
                    Date
                  </p>
                  <p className="font-medium text-slate-900">{cert.date}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  About this Certification
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {cert.desc}
                </p>
              </section>

              {/* Skills Grid */}
              {cert.skills && cert.skills.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Code2 className="text-amber-500" /> Skills Acquired
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* External Link */}
              {cert.link && cert.link !== "#" && (
                <div className="pt-4">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20"
                  >
                    Verify Credential
                    <ExternalLink size={18} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function AwardIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}
