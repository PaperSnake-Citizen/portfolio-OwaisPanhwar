import { useState } from "react";
import {
  ArrowUpRight,
  Zap,
  Smartphone,
  MessageCircle,
  Wallet,
} from "lucide-react";

const COLORS = {
  cream: "#F7EFDD",
  paper: "#FBF5E7",
  ink: "#221D17",
  inkSoft: "#55493C",
  marigold: "#F0A202",
  marigoldDeep: "#C97F00",
  teal: "#0F6B5C",
  pink: "#D6336C",
};

const slab = { fontFamily: "'Alfa Slab One', cursive" };
const mono = { fontFamily: "'IBM Plex Mono', monospace" };

const projects = [
  {
    no: "001",
    name: "The Venue Banquet",
    role: "Wedding hall · Hyderabad",
    desc: "Full site build for a local wedding venue — dark, luxury-leaning design built to make the space look premium, fully optimized for guests browsing on mobile.",
    url: "https://venue-banquet-five.vercel.app/",
    tilt: "-1.5deg",
  },
  {
    no: "002",
    name: "Bismillah Restaurant",
    role: "Delivery page · Jamshoro",
    desc: "A delivery-focused landing page built so customers can see the menu and place an order in seconds — no clutter, fast load, phone-first layout.",
    url: "https://bm-restaurant-jamshoro.vercel.app/",
    tilt: "1deg",
  },
  {
    no: "003",
    name: "Italian Pizza — Jamshoro",
    role: "Restaurant concept build",
    desc: "A demo build for a pizza restaurant — used to show local food businesses exactly what a modern, mobile-ready ordering page could look like for them.",
    url: "https://demo-website-lac-nine.vercel.app/",
    tilt: "-1deg",
  },
  {
    no: "004",
    name: "Da Vinci",
    role: "Brand / concept site",
    desc: "A clean, modern site build used to show what a sharp, custom-designed brand presence looks like beyond a generic template.",
    url: "https://davinci-website-inky.vercel.app/",
    tilt: "1.5deg",
  },
];

const steps = [
  { num: "01", title: "Brief", desc: "Quick chat about your business, what you need, and what a win looks like for you." },
  { num: "02", title: "Design", desc: "A first look at layout and style within 24–48 hours, built around your business, not a template." },
  { num: "03", title: "Build", desc: "Fully built and mobile-tested — most sites are ready within a week." },
  { num: "04", title: "Launch", desc: "Deployed live, walked through with you, and handed over — yours to keep." },
];

const whys = [
  { icon: Zap, title: "Fast turnaround", desc: "Days, not months — you're not waiting behind a queue of other clients." },
  { icon: Smartphone, title: "Mobile-first, always", desc: "Most of your customers are finding you on a phone. Every build starts there." },
  { icon: MessageCircle, title: "Direct communication", desc: "You talk to the developer, not a project manager relaying messages." },
  { icon: Wallet, title: "Priced for local business", desc: "Rates built around what a small business can actually justify spending." },
];

type Project = {
  no: string;
  name: string;
  role: string;
  desc: string;
  url: string;
  tilt: string;
};

function ProjectCard({ project }: { project: Project }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="relative rounded-md overflow-hidden transition-transform duration-200"
      style={{
        backgroundColor: COLORS.paper,
        border: `2px solid ${COLORS.ink}`,
        boxShadow: `6px 6px 0 ${COLORS.ink}`,
        transform: `rotate(${project.tilt}) ${hover ? "translate(-3px,-3px)" : ""}`,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* hanging bolts */}
      <span
        className="absolute top-2 left-2.5 w-2 h-2 rounded-full"
        style={{ backgroundColor: COLORS.inkSoft }}
      />
      <span
        className="absolute top-2 right-2.5 w-2 h-2 rounded-full"
        style={{ backgroundColor: COLORS.inkSoft }}
      />

      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ borderBottom: `2px dashed ${COLORS.ink}20` }}
      >
        <span className="text-[11px] tracking-widest" style={{ ...mono, color: COLORS.inkSoft }}>
          ORDER № {project.no}
        </span>
        <span className="flex items-center gap-1.5 text-[10px] tracking-widest" style={{ ...mono, color: COLORS.teal }}>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: COLORS.teal, boxShadow: `0 0 0 3px ${COLORS.teal}30` }}
          />
          LIVE
        </span>
      </div>

      <div className="relative h-48 bg-black/90">
        <iframe
          src={project.url}
          title={project.name}
          loading="lazy"
          className="absolute top-0 left-0 border-0 pointer-events-none origin-top-left"
          style={{ width: "250%", height: "250%", transform: "scale(0.4)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 55%, rgba(20,17,15,0.85) 100%)" }}
        />
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3.5 inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded"
          style={{ ...mono, backgroundColor: "rgba(251,245,231,0.92)", color: COLORS.ink, border: `1px solid ${COLORS.ink}` }}
        >
          Visit live site <ArrowUpRight size={12} />
        </a>
      </div>

      <div className="px-4 pt-4 pb-5">
        <h3 className="text-xl" style={slab}>{project.name}</h3>
        <span className="block text-[11px] tracking-wide mt-1.5" style={{ ...mono, color: COLORS.pink }}>
          {project.role}
        </span>
        <p className="text-sm mt-3 leading-relaxed" style={{ color: COLORS.inkSoft }}>
          {project.desc}
        </p>
      </div>
    </div>
  );
}

export default function Main() {
  return (
    <div style={{ backgroundColor: COLORS.cream, color: COLORS.ink, fontFamily: "'Inter', sans-serif" }}>
      {/* ---------- WORK ---------- */}
      <section id="work" className="max-w-5xl mx-auto px-7 py-24" style={{ borderTop: `1px solid ${COLORS.ink}1a` }}>
        <div className="max-w-xl mb-14">
          <span className="text-xs tracking-widest" style={{ ...mono, color: COLORS.marigoldDeep }}>
            RECENT ORDERS
          </span>
          <h2 className="text-3xl sm:text-4xl mt-3" style={slab}>
            Real sites, live right now.
          </h2>
          <p className="mt-3.5 text-[15px]" style={{ color: COLORS.inkSoft }}>
            Click into any card — these aren't mockups, they're the actual deployed builds. Scroll and
            click straight through them below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-10 sm:gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.no} project={p} />
          ))}
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="max-w-5xl mx-auto px-7 py-24" style={{ borderTop: `1px solid ${COLORS.ink}1a` }}>
        <div className="max-w-xl mb-14">
          <span className="text-xs tracking-widest" style={{ ...mono, color: COLORS.marigoldDeep }}>
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl mt-3" style={slab}>
            From message to live site.
          </h2>
          <p className="mt-3.5 text-[15px]" style={{ color: COLORS.inkSoft }}>
            No agency layers, no runaround — you talk directly to the person building your site.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-5 rounded"
              style={{ backgroundColor: COLORS.paper, border: `2px solid ${COLORS.ink}` }}
            >
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[11px]"
                style={{ ...mono, border: `2px solid ${COLORS.teal}`, color: COLORS.teal }}
              >
                {step.num}
              </span>
              <h3 className="text-lg font-semibold mt-3.5">{step.title}</h3>
              <p className="text-[13.5px] mt-2 leading-relaxed" style={{ color: COLORS.inkSoft }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- WHY ---------- */}
      <section id="why" className="max-w-5xl mx-auto px-7 py-24" style={{ borderTop: `1px solid ${COLORS.ink}1a` }}>
        <div className="max-w-xl mb-14">
          <span className="text-xs tracking-widest" style={{ ...mono, color: COLORS.marigoldDeep }}>
            WHY WORK WITH ME
          </span>
          <h2 className="text-3xl sm:text-4xl mt-3" style={slab}>
            Built for small businesses,
            <br /> not enterprise budgets.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-2">
          {whys.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-4 py-5"
              style={{ borderBottom: `1px solid ${COLORS.ink}1a` }}
            >
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full shrink-0"
                style={{ backgroundColor: COLORS.marigold, color: COLORS.ink }}
              >
                <Icon size={17} />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="text-[13.5px] mt-1.5" style={{ color: COLORS.inkSoft }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}