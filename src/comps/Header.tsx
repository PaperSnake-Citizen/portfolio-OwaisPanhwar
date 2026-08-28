import { useEffect, type CSSProperties } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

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

const buntingColors = [
  COLORS.marigold,
  COLORS.teal,
  COLORS.pink,
  COLORS.ink,
  COLORS.marigoldDeep,
  COLORS.teal,
];

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Why me", href: "#why" },
];

const stack = ["REACT", "REACT NATIVE", "TYPESCRIPT", "TAILWIND", "DAISYUI"];

export default function Header() {
  // Loads the two display/mono fonts this design relies on.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap";
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const slab: CSSProperties = { fontFamily: "'Alfa Slab One', cursive" };
  const mono: CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" };
  const hireMeStyle: CSSProperties = {
    ...mono,
    border: `2px dashed ${COLORS.ink}`,
    color: COLORS.ink,
    transform: "rotate(-3deg)",
  };

  return (
    <div style={{ backgroundColor: COLORS.cream, color: COLORS.ink, fontFamily: "'Inter', sans-serif" }}>
      {/* ---------- BUNTING STRIP ---------- */}
      <div className="flex w-full h-4.5 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="flex-1 h-4.5"
            style={{
              backgroundColor: buntingColors[i % buntingColors.length],
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />
        ))}
      </div>

      {/* ---------- NAV ---------- */}
      <nav
        className="sticky top-0 z-50"
        style={{ backgroundColor: COLORS.paper, borderBottom: `3px solid ${COLORS.ink}` }}
      >
        <div className="max-w-5xl mx-auto px-7 h-18.5 flex items-center justify-between">
          <div className="relative inline-flex items-center">
            <span className="relative z-10 text-2xl" style={slab}>
              Owais Panhwar
            </span>
            <span
              className="absolute -left-1 right-0 bottom-0.5 h-2.75 rounded-sm z-0"
              style={{ backgroundColor: COLORS.marigold, transform: "rotate(-1.5deg)" }}
            />
          </div>

          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-wider pb-1 border-b-2 border-transparent hover:border-current transition-colors"
                style={{ ...mono, color: COLORS.inkSoft }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="text-xs font-semibold uppercase tracking-wide px-5 py-2.5 rounded-full transition-transform hover:-rotate-0 hover:bg-[#F0A202]"
            style={hireMeStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "rotate(-3deg)")}
          >
            Hire me →
          </a>
        </div>
      </nav>

      {/* ---------- HERO ---------- */}
      <header className="max-w-5xl mx-auto px-7 pt-20 pb-24">
        <span
          className="inline-flex items-center gap-2 text-[11px] tracking-widest px-3.5 py-1.5 rounded mb-7"
          style={{ ...mono, border: `2px solid ${COLORS.teal}`, color: COLORS.teal, backgroundColor: COLORS.paper }}
        >
          <span style={{ color: COLORS.pink }}>●</span> SINDH · HYDERABAD, PK
        </span>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl leading-[1.08] max-w-3xl font-normal"
          style={slab}
        >
          Websites{" "}
          <span className="relative inline-block whitespace-nowrap">
            <span
              className="absolute -left-1.5 -right-2 bottom-1.5 top-[42%] -z-10 rounded-tl-sm rounded-br-sm rounded-tr-md rounded-bl-md"
              style={{ backgroundColor: COLORS.marigold, transform: "rotate(-1deg)" }}
            />
            hand-built
          </span>{" "}
          for businesses that actually need them.
        </h1>

        <p className="mt-6 max-w-xl text-[17px] leading-relaxed" style={{ color: COLORS.inkSoft }}>
          Self-taught developer working in React, React Native, TypeScript and Tailwind. I've already
          shipped live sites for restaurants and a wedding venue — real businesses, real launches,
          real customers finding them online.
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold uppercase tracking-wide px-6 py-3.5 rounded transition-transform"
            style={{
              ...mono,
              backgroundColor: COLORS.ink,
              color: COLORS.paper,
              border: `2px solid ${COLORS.ink}`,
              boxShadow: `5px 5px 0 ${COLORS.teal}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translate(-3px,-3px)";
              e.currentTarget.style.boxShadow = `8px 8px 0 ${COLORS.teal}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translate(0,0)";
              e.currentTarget.style.boxShadow = `5px 5px 0 ${COLORS.teal}`;
            }}
          >
            Message me on Fiverr <ArrowRight size={15} />
          </a>

          <a
            href="#work"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold uppercase tracking-wide px-6 py-3.5 rounded transition-transform"
            style={{ ...mono, border: `2px solid ${COLORS.ink}`, color: COLORS.ink }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translate(-3px,-3px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translate(0,0)")}
          >
            See the live work <ExternalLink size={14} />
          </a>
        </div>

        <div className="flex flex-wrap gap-3.5 mt-14">
          {stack.map((label, i) => {
            const rotations = ["-4deg", "3deg", "-2deg", "4deg", "-3deg"];
            const bg = i === 1 ? COLORS.marigold : i === 3 ? "#fff" : i === 4 ? COLORS.teal : COLORS.paper;
            const color = i === 4 ? COLORS.paper : COLORS.ink;
            return (
              <span
                key={label}
                className="text-xs font-semibold px-4 py-2 rounded-full"
                style={{
                  ...mono,
                  border: `2px solid ${i === 4 ? COLORS.teal : COLORS.ink}`,
                  backgroundColor: bg,
                  color,
                  boxShadow: `3px 3px 0 ${i === 4 ? COLORS.teal : COLORS.ink}`,
                  transform: `rotate(${rotations[i % rotations.length]})`,
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
      </header>
    </div>
  );
}