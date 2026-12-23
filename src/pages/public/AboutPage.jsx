import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';

const TEAM = [
  { name: 'Hiba Shoaib', focus: 'Project Coordination & SOC Governance' },
  { name: 'Areesha Asif', focus: 'Agentic AI & Digital Forensics' },
  { name: 'Fiza Sagheer', focus: 'Flutter Mobile & Response Workflows' },
  { name: 'Maryam Farrukh', focus: 'ML Threat Detection & Datasets' },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#111522] p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
                <GraduationCap className="h-4 w-4" />
                <span>Final Year Project • Batch SE 24 A &amp; B (2024–2027)</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold text-white">
                Jinnah University for Women
              </h1>
              <p className="mt-1 text-sm font-medium text-[#9298AC]">
                Department of Computer Science &amp; Software Engineering
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9298AC]">
                Cyber Razor 2.0 is developed as an academic Final Year Project under the supervision
                of <span className="font-semibold text-white">Miss Hiba Sharif</span>, combining
                practical SOC workflows, machine-learning threat classification, and auditable
                agentic digital forensics.
              </p>

              <div className="mt-6">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5538DB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6649EC]"
                >
                  Explore Live Frontend Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="rounded-xl border border-white/8 bg-[#191F30] p-5 text-center"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#5538DB]/25 text-xs font-bold text-[#A799FF]">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">{member.name}</p>
                  <p className="mt-1 text-[11px] text-[#9298AC]">{member.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
