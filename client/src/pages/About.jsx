import { motion } from 'framer-motion';
import { Award, Compass, Layers, Users } from 'lucide-react';

const team = [
  { name: 'Aarav Mehta', role: 'Founder & Creative Director', focus: 'Brand Strategy & Film Direction' },
  { name: 'Zoya Khan', role: 'Lead Video Editor & Colorist', focus: 'Reels, YouTube & DaVinci Resolve' },
  { name: 'Devansh Nair', role: 'Performance Marketing Lead', focus: 'Meta Ads, ROAS & Funnel Architecture' },
  { name: 'Ishaan Verma', role: 'Full-Stack Web Architect', focus: 'MERN Stack, GSAP & E-Commerce' },
];

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
          About OFFFRAME360
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-white sm:text-6xl">
          Built for brands that refuse to look ordinary.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-300">
          OFFFRAME360 is a modern digital creative agency uniting cinematic production, performance advertising, and custom web engineering under one roof.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-7">
          <Compass className="h-8 w-8 text-[#D5FA38]" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">Our Vision</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            To become the go-to 360° creative growth partner for ambitious startups and D2C brands across India and globally.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-7">
          <Layers className="h-8 w-8 text-[#D5FA38]" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">Our Mission</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Eliminate the gap between pretty visuals and measurable ROI. Every shoot, reel, and website we ship is engineered to convert.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-7">
          <Award className="h-8 w-8 text-[#D5FA38]" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">Our Edge</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Transparent client portals, real-time ad analytics, fast content approvals, and unified production + performance teams.
          </p>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex items-center gap-2 text-[#D5FA38]">
          <Users className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">Core Studio Team</span>
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold text-white">The Minds Behind the Frame</h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-white/10 bg-[#252525]/40 p-6 transition hover:border-[#D5FA38]/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D5FA38] font-display text-lg font-extrabold text-[#101010]">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">{member.name}</h3>
              <p className="text-xs font-semibold text-[#D5FA38]">{member.role}</p>
              <p className="mt-2 text-xs text-zinc-400">{member.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
