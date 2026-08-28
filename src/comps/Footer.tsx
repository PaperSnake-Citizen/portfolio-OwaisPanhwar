import { ArrowRight, GitBranch, Globe } from "lucide-react";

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

const slab = { fontFamily: "'Alfa Slab One', cursive" };
const mono = { fontFamily: "'IBM Plex Mono', monospace" };

const footLinks = [
  { label: "GitHub", href: "https://github.com/PaperSnake-Citizen", icon: GitBranch },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/owais-panhwar-6623573a6/?isSelfProfile=true", icon: Globe },
  { label: "Fiverr", href: "https://www.fiverr.com/s/jyvPEga", icon: ArrowRight },
];

export default function Footer() {
  return (
    <div style={{ backgroundColor: COLORS.cream, color: COLORS.ink, fontFamily: "'Inter', sans-serif" }}>
      {/* ---------- FINAL CTA ---------- */}
      <section
        id="contact"
        className="max-w-5xl mx-auto px-7 py-28 text-center"
        style={{ borderTop: `1px solid ${COLORS.ink}1a` }}
      >
        <span
          className="inline-flex items-center gap-2 text-[11px] tracking-widest px-3.5 py-1.5 rounded mb-7"
          style={{ ...mono, border: `2px solid ${COLORS.teal}`, color: COLORS.teal, backgroundColor: COLORS.paper }}
        >
          <span style={{ color: COLORS.pink }}>●</span> LET'S BUILD YOURS
        </span>

        <h2 className="text-3xl sm:text-5xl max-w-2xl mx-auto leading-tight" style={slab}>
          Got a business that needs a real website?
        </h2>

        <p className="mt-5 max-w-md mx-auto text-[15.5px]" style={{ color: COLORS.inkSoft }}>
          Send a message and tell me what you're working with — I'll reply with next steps.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-4 mt-10">
          <a
            href="https://www.fiverr.com/s/jyvPEga"
            target="_blank"
            rel="noopener noreferrer"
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
            Message on Fiverr <ArrowRight size={15} />
          </a>


        </div>
      </section>

      {/* ---------- FOOTER BAR ---------- */}
      <footer style={{ borderTop: `3px solid ${COLORS.ink}`, backgroundColor: COLORS.paper }}>
        <div className="max-w-5xl mx-auto px-7 py-7 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11.5px]" style={{ ...mono, color: COLORS.inkSoft }}>
            © 2026 Owais Panhwar — built with React, Tailwind & too much coffee.
          </span>

          <div className="flex items-center gap-6">
            {footLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] transition-colors"
                style={{ color: COLORS.inkSoft }}
                onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.marigoldDeep)}
                onMouseLeave={(e) => (e.currentTarget.style.color = COLORS.inkSoft)}
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* bottom bunting — bookends the top strip from the header */}
        <div className="flex w-full h-3.5 overflow-hidden">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className="flex-1 h-3.5"
              style={{
                backgroundColor: buntingColors[i % buntingColors.length],
                clipPath: "polygon(0 100%, 100% 100%, 50% 0)",
              }}
            />
          ))}
        </div>
      </footer>
    </div>
  );
}