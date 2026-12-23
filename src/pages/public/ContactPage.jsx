import { useState } from 'react';
import { Mail, Send, CheckCircle2, MapPin, Building2 } from 'lucide-react';

export default function ContactPage() {
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
            Project Inquiry
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">Contact the Cyber Razor Team</h1>
          <p className="mt-2 text-sm text-[#9298AC]">
            Questions regarding our FYP demonstration, architecture, or evaluation? Send us a message.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="rounded-xl border border-white/8 bg-[#111522] p-5">
              <Building2 className="h-5 w-5 text-[#3988FF]" />
              <h2 className="mt-3 text-sm font-semibold text-white">Department</h2>
              <p className="mt-1 text-xs text-[#9298AC]">
                Computer Science &amp; Software Engineering, Jinnah University for Women
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#111522] p-5">
              <MapPin className="h-5 w-5 text-[#21C995]" />
              <h2 className="mt-3 text-sm font-semibold text-white">Academic Batch</h2>
              <p className="mt-1 text-xs text-[#9298AC]">
                Batch SE 24 A &amp; B (2024–2027) • Supervisor: Miss Hiba Sharif
              </p>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#191F30] p-6 md:col-span-7"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Full Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                placeholder="Dr. / Evaluator Name"
                className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Email Address</label>
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                placeholder="evaluator@juw.edu.pk"
                className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Write your feedback or inquiry..."
                className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              {contactSent ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#21C995]">
                  <CheckCircle2 className="h-4 w-4" />
                  Demo inquiry recorded locally.
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9298AC]">
                  <Mail className="h-3.5 w-3.5" />
                  Frontend demo form
                </span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6649EC] transition-colors"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
