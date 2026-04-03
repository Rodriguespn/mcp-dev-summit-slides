"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

/* ─── Supabase logo SVG ─── */
function SupabaseLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 109 113" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill="url(#paint0_linear)" />
      <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill="url(#paint1_linear)" fillOpacity="0.2" />
      <path d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z" fill="#3ECF8E" />
      <defs>
        <linearGradient id="paint0_linear" x1="53.9738" y1="54.974" x2="94.1635" y2="71.8295" gradientUnits="userSpaceOnUse">
          <stop stopColor="#249361" />
          <stop offset="1" stopColor="#3ECF8E" />
        </linearGradient>
        <linearGradient id="paint1_linear" x1="36.1558" y1="30.578" x2="54.4844" y2="65.0806" gradientUnits="userSpaceOnUse">
          <stop />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Slide wrapper ─── */
function Slide({
  children,
  active,
  className = "",
}: {
  children: React.ReactNode;
  active: boolean;
  className?: string;
}) {
  return (
    <div
      className={`slide absolute inset-0 flex flex-col justify-center px-20 py-16 ${active ? "active" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── Number badge ─── */
function NumberBadge({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sb-green/10 border border-sb-green/20 text-sb-green font-mono text-sm font-bold shrink-0">
      {n}
    </span>
  );
}

/* ─── Card component ─── */
function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-sb-surface/60 border border-sb-border rounded-xl p-6 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── Rotate phone SVG ─── */
function RotatePhoneIcon({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ animation: "rotatePhone 3s ease-in-out infinite" }}
    >
      {/* Phone body */}
      <rect
        x="28"
        y="12"
        width="44"
        height="76"
        rx="8"
        stroke="#3ECF8E"
        strokeWidth="3"
        fill="none"
      />
      {/* Screen */}
      <rect
        x="33"
        y="22"
        width="34"
        height="52"
        rx="2"
        fill="#3ECF8E"
        opacity="0.15"
      />
      {/* Home indicator */}
      <rect
        x="42"
        y="80"
        width="16"
        height="3"
        rx="1.5"
        fill="#3ECF8E"
        opacity="0.5"
      />
      {/* Camera dot */}
      <circle cx="50" cy="17" r="2" fill="#3ECF8E" opacity="0.5" />
      {/* Rotation arrow */}
      <path
        d="M78 50 C78 30, 62 18, 50 18"
        stroke="#3ECF8E"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="4 3"
      />
      <path
        d="M54 12 L50 18 L56 21"
        stroke="#3ECF8E"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/* ─── Portrait orientation overlay ─── */
function PortraitOverlay() {
  return (
    <div className="portrait-overlay fixed inset-0 z-[999] flex-col items-center justify-center bg-background">
      <RotatePhoneIcon className="w-28 h-28" />
      <h2 className="mt-8 font-[var(--font-display)] font-extrabold text-2xl text-foreground tracking-tight text-center px-8">
        Rotate your phone
      </h2>
      <p className="mt-3 text-sb-muted text-sm text-center px-10 leading-relaxed max-w-xs">
        This presentation is best viewed in landscape mode
      </p>
      <div className="mt-6 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-sb-green pulse-green" />
        <span className="text-xs text-sb-green font-medium uppercase tracking-wider">MCP Dev Summit 2026</span>
      </div>
    </div>
  );
}

/* ─── Pros/Cons list ─── */
function ProConList({ pros, cons }: { pros: React.ReactNode[]; cons: React.ReactNode[] }) {
  return (
    <div className="space-y-3">
      {pros.map((p, i) => (
        <div key={`p${i}`} className="flex items-start gap-2 text-sm leading-relaxed">
          <span className="mt-0.5 text-sb-green font-bold text-xs">+</span>
          <span className="text-foreground/90">{p}</span>
        </div>
      ))}
      {cons.map((c, i) => (
        <div key={`c${i}`} className="flex items-start gap-2 text-sm leading-relaxed">
          <span className="mt-0.5 text-red-400 font-bold text-xs">&minus;</span>
          <span className="text-sb-muted">{c}</span>
        </div>
      ))}
    </div>
  );
}

const TOTAL_SLIDES = 12;
export default function Presentation() {
  const [current, setCurrent] = useState(0);
  const [showAnalogy, setShowAnalogy] = useState(false);
  const [dark, setDark] = useState(false);

  /* Toggle dark class on root element */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  /* Reset analogy reveal when leaving slide 8 */
  useEffect(() => {
    if (current !== 7) setShowAnalogy(false);
  }, [current]);

  const advance = useCallback(() => {
    if (current === 7 && !showAnalogy) {
      setShowAnalogy(true);
    } else {
      setCurrent((c) => Math.min(TOTAL_SLIDES - 1, c + 1));
    }
  }, [current, showAnalogy]);

  const goBack = useCallback(() => {
    if (current === 7 && showAnalogy) {
      setShowAnalogy(false);
    } else {
      setCurrent((c) => Math.max(0, c - 1));
    }
  }, [current, showAnalogy]);

  const goTo = useCallback(
    (n: number) => setCurrent(Math.max(0, Math.min(TOTAL_SLIDES - 1, n))),
    []
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        advance();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goBack();
      }
      if (e.key === "Home") goTo(0);
      if (e.key === "End") goTo(TOTAL_SLIDES - 1);
      if (e.key === "d") setDark((prev) => !prev);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance, goBack, goTo]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button") || target.closest("a")) return;
      advance();
    },
    [advance]
  );

  /* ─── Touch swipe support ─── */
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      const threshold = 50;
      if (diff > threshold) advance();
      else if (diff < -threshold) goBack();
      touchStartX.current = null;
    },
    [advance, goBack]
  );

  return (
    <>
      <PortraitOverlay />
      <main
        className="presentation-content relative w-screen h-screen overflow-hidden bg-background cursor-pointer"
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 1 — Title
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 0} className={`items-center text-center ${dark ? "!bg-[#1a1a1a]" : "!bg-[#F5F5F5]"}`}>
        {/* Background base */}
        <div className={`absolute inset-0 z-0 ${dark ? "bg-[#1a1a1a]" : "bg-[#F5F5F5]"}`} />
        {/* Globe background — dark or light SVG */}
        <Image
          src={dark ? "/slides/bg-globe.svg" : "/slides/bg-globe-light.svg"}
          alt=""
          fill
          className="object-cover object-right pointer-events-none z-[1]"
          priority
        />
        {/* Green glow — top right corner */}
        <div className={`absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full z-[2] pointer-events-none blur-[120px] ${dark ? "bg-sb-green/20" : "bg-sb-green/15"}`} />
        <div className="relative z-10 stagger mb-4">
          <SupabaseLogo className="w-14 h-14 mx-auto" />
        </div>
        <h1 className={`relative z-10 font-[var(--font-display)] font-extrabold text-6xl md:text-7xl leading-[1.05] tracking-tight max-w-4xl stagger ${dark ? "text-white" : "text-[#1a1a1a]"}`}>
          Combine{" "}
          <span className="text-sb-green">Skills</span> and{" "}
          <span className="text-sb-green">MCP</span>
          <br />
          To Close the Context Gap
        </h1>
        <p className={`relative z-10 mt-6 text-lg max-w-2xl mx-auto leading-relaxed stagger ${dark ? "text-white/60" : "text-[#1a1a1a]/50"}`}>
          As AI agents become more capable, their biggest limitation is no longer reasoning — it&apos;s <em className={`not-italic font-semibold ${dark ? "text-white" : "text-[#1a1a1a]"}`}>context</em>.
        </p>
        <div className={`relative z-10 mt-10 flex items-center gap-4 text-sm stagger ${dark ? "text-white/50" : "text-[#1a1a1a]/40"}`}>
          <span className={`font-[var(--font-display)] font-semibold ${dark ? "text-white" : "text-[#1a1a1a]"}`}>MCP Dev Summit NA 2026</span>
          <span className={`w-1 h-1 rounded-full ${dark ? "bg-white/30" : "bg-[#1a1a1a]/20"}`} />
          <span>New York City</span>
          <span className={`w-1 h-1 rounded-full ${dark ? "bg-white/30" : "bg-[#1a1a1a]/20"}`} />
          <span>Pedro Rodrigues</span>
          <span className={`w-1 h-1 rounded-full ${dark ? "bg-white/30" : "bg-[#1a1a1a]/20"}`} />
          <span>Supabase</span>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 2 — Introduction (Pedro)
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 1}>
        <div className="grid grid-cols-[auto_minmax(0,620px)_auto] justify-center items-center gap-20 h-full">
          {/* Left: Photo */}
          <div className="stagger">
            <div className="w-[240px] h-[240px] rounded-2xl overflow-hidden border-2 border-sb-border shadow-lg">
              <Image
                src="/slides/image6.jpg"
                alt="Pedro Rodrigues"
                width={240}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Center: Bio */}
          <div>
            <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
              Hi, I&apos;m <span className="text-sb-green">Pedro</span> 👋
            </h2>
            <p className="mt-2 text-sb-muted text-lg stagger">
              Full time Software Engineer, Part time Sports Lover
            </p>
            <div className="mt-8 space-y-4 stagger">
              <Card className="flex items-center gap-4">
                <SupabaseLogo className="w-8 h-8 shrink-0" />
                <div>
                  <p className="font-[var(--font-display)] font-bold text-foreground">AI Tooling Engineer @ Supabase</p>
                  <p className="text-sm text-sb-muted">MCP Dev Summit Europe 2025 Keynote Speaker</p>
                  <p className="text-sm text-sb-muted">MCP enthusiast</p>
                </div>
              </Card>
              <Card className="flex items-center gap-4">
                <span className="text-2xl shrink-0">🇵🇹</span>
                <div>
                  <p className="font-[var(--font-display)] font-bold text-foreground">Co-founder of Lisbon AI Week</p>
                  <p className="text-sm text-sb-muted">Co-hosted MCP Conference Lisbon 2025</p>
                </div>
              </Card>
            </div>
            <div className="mt-6 flex items-center gap-6 stagger">
              <span className="flex items-center gap-2 text-sm text-sb-muted">
                <Image src="/slides/image9.png" alt="LinkedIn" width={18} height={18} />
                pedro-neves-rodrigues
              </span>
              <span className="flex items-center gap-2 text-sm text-sb-muted">
                <Image src="/slides/image11.png" alt="X" width={16} height={16} />
                @Rodriguespn23
              </span>
              <span className="flex items-center gap-2 text-sm text-sb-muted">
                <Image src="/slides/image10.jpg" alt="GitHub" width={18} height={18} />
                Rodriguespn
              </span>
            </div>
          </div>
          {/* Right: LinkedIn QR */}
          <div className="flex flex-col items-center gap-4 stagger">
            <div className="rounded-2xl border border-sb-green/30 bg-sb-card p-5 shadow-sm">
              <QRCodeSVG
                value="https://www.linkedin.com/in/pedro-neves-rodrigues/"
                size={200}
                fgColor="#3ECF8E"
                bgColor={dark ? "#1f1f1f" : "#ffffff"}
              />
            </div>
            <span className="text-sm text-sb-muted">Connect on LinkedIn</span>
          </div>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 3 — What is MCP? (3 primitives)
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 2}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          What is <span className="text-sb-green">MCP</span>?
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          An open standard for connecting AI agents to external systems. Like USB-C for AI applications.
        </p>
        {/* Primitives — horizontal row */}
        <div className="mt-8 stagger">
          <h3 className="font-[var(--font-display)] font-bold text-sm text-sb-green uppercase tracking-wider mb-4">Primitives</h3>
          <div className="grid grid-cols-3 gap-5">
            {[
              { label: "Tools", icon: <svg className="w-7 h-7 text-sb-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.049.58.025 1.194-.14 1.743" /></svg>, desc: "Functions agents invoke to act" },
              { label: "Resources", icon: <svg className="w-7 h-7 text-sb-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" /></svg>, desc: "Data sources for context" },
              { label: "Prompts", icon: <svg className="w-7 h-7 text-sb-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>, desc: "Reusable interaction templates" },
            ].map((item, i) => (
              <div key={i} className="relative rounded-xl border border-sb-border bg-sb-card p-5 pl-8 overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-1 h-full bg-sb-green" />
                <div className="flex justify-center mb-3">{item.icon}</div>
                <h4 className="font-[var(--font-display)] font-bold text-foreground">{item.label}</h4>
                <p className="mt-1 text-sm text-sb-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Other MCP features — inline row */}
        <div className="mt-6 stagger">
          <h3 className="font-[var(--font-display)] font-bold text-sm text-sb-muted uppercase tracking-wider mb-4">Other MCP Features</h3>
          <div className="flex gap-6">
            {[
              { label: "OAuth 2.1", desc: "Credential isolation & governance" },
              { label: "Transports", desc: "Stdio + Streamable HTTP" },
              { label: "Sampling", desc: "Server-initiated LLM completions" },
              { label: "Elicitation", desc: "Request user confirmation" },
            ].map((item, i) => (
              <div key={i} className="flex-1 flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sb-muted/40 shrink-0" />
                <div>
                  <h4 className="font-[var(--font-display)] font-bold text-sm text-foreground">{item.label}</h4>
                  <p className="mt-0.5 text-xs text-sb-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="absolute bottom-12 left-20 text-xs text-sb-muted/50">
          Source: modelcontextprotocol.io
        </p>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 4 — What are Skills?
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 3}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          What are <span className="text-sb-green">Skills</span>?
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          Folders containing instructions, scripts, and resources that agents discover and load dynamically when relevant to a task.
        </p>
        <div className="mt-8 flex gap-6 stagger" style={{ minHeight: 320 }}>
          {/* Skill file preview — inverts with theme for contrast */}
          <div className={`flex-1 rounded-xl overflow-hidden shadow-lg border ${dark ? "border-sb-border bg-white" : "border-[#2e2e2e] bg-[#1a1a1a]"}`}>
            <div className={`flex items-center gap-2 px-4 py-3 border-b ${dark ? "border-sb-border bg-white" : "border-[#2e2e2e] bg-[#1a1a1a]"}`}>
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className={`ml-3 text-xs font-mono ${dark ? "text-[#999]" : "text-[#888]"}`}>pdf-processing/SKILL.md</span>
            </div>
            <pre className={`p-5 text-[13px] leading-relaxed overflow-hidden ${dark ? "text-[#333]" : "text-[#e0e0e0]"}`}>
              <code>
                <span className={dark ? "text-[#ccc]" : "text-[#555]"}>---</span>{"\n"}
                <span className={dark ? "text-[#24B47E]" : "text-[#3ECF8E]"}>name</span><span className={dark ? "text-[#999]" : "text-[#888]"}>:</span> pdf-processing{"\n"}
                <span className={dark ? "text-[#24B47E]" : "text-[#3ECF8E]"}>description</span><span className={dark ? "text-[#999]" : "text-[#888]"}>:</span> Extract PDF text, fill{"\n"}
                {"  "}forms, merge files. Use when{"\n"}
                {"  "}handling PDFs.{"\n"}
                <span className={dark ? "text-[#ccc]" : "text-[#555]"}>---</span>{"\n\n"}
                <span className={dark ? "text-[#999]" : "text-[#888]"}>## When to use this skill</span>{"\n"}
                Use this skill when the user{"\n"}
                needs to work with PDF files...{"\n\n"}
                <span className={dark ? "text-[#999]" : "text-[#888]"}>## How to extract text</span>{"\n"}
                1. Use pdfplumber for text...{"\n\n"}
                <span className={dark ? "text-[#999]" : "text-[#888]"}>## How to fill forms</span>{"\n"}
                ...
              </code>
            </pre>
          </div>
          {/* Anatomy — aligned to code block height */}
          <div className="flex-1 flex flex-col gap-3 justify-between">
            {[
              {
                label: "Frontmatter",
                desc: "Name and description — agents use this lightweight index (~100 tokens) to discover and select the right skill",
                icon: <svg className="w-7 h-7 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" /></svg>,
              },
              {
                label: "Instructions",
                desc: "Procedural knowledge, best practices, and domain expertise in natural language — loaded on demand (<5k tokens)",
                icon: <svg className="w-7 h-7 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>,
              },
              {
                label: "Bundled Resources",
                desc: "Optional scripts/, references/, and assets/ — executable code, docs, and templates the agent uses during execution",
                icon: <svg className="w-7 h-7 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>,
              },
            ].map((part, i) => (
              <Card key={i} className="flex items-center gap-4 flex-1">
                {part.icon}
                <div>
                  <h4 className="font-[var(--font-display)] font-bold text-foreground">{part.label}</h4>
                  <p className="mt-1 text-sm text-sb-muted leading-relaxed">{part.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <p className="absolute bottom-12 left-20 text-xs text-sb-muted/50">
          Source: agentskills.io/what-are-skills
        </p>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 5 — Tools vs Scripts
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 4} className="slide-from-left">

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          MCP <span className="text-foreground">Tools</span> <span className="text-sb-muted font-normal text-3xl">vs</span> Skill <span className="text-sb-green">Scripts</span>
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          RPC-boundary functions vs executable code bundled with instructions.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 stagger">
          {/* MCP Tools */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-muted/40" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-foreground mb-5">MCP tools</h3>
            <ProConList
              pros={[
                "typed arguments with JSON schema",
                "process & credential isolation",
                "remote execution",
              ]}
              cons={[
                <>schema bloat at scale <sup className="text-sb-green font-semibold">[1]</sup></>,
                "higher ceremony — restart on changes, JSON-RPC overhead",
              ]}
            />
          </div>
          {/* Skill Scripts */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-sb-green mb-5">Skill scripts</h3>
            <ProConList
              pros={[
                "zero schema overhead until invoked",
                "instant iteration — edit, save, done",
                "agents can self-author scripts",
              ]}
              cons={[
                "requires shell access — broader security surface",
                "portability issues across environments",
              ]}
            />
          </div>
        </div>
        <p className="absolute bottom-12 left-20 text-xs text-sb-muted/50">
          <span className="text-sb-green font-semibold">[1]</span> Solutions: Claude Code Tool Search Tool (platform.claude.com) &middot; Code Mode MCP (blog.cloudflare.com)
        </p>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 6 — Resources vs References
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 5} className="slide-from-right">

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          MCP <span className="text-foreground">Resources</span> <span className="text-sb-muted font-normal text-3xl">vs</span> Skill <span className="text-sb-green">References</span>
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          Same goal — contextual data for agents. Different distribution models.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 stagger">
          {/* MCP Resources */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-muted/40" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-foreground mb-5">MCP resources</h3>
            <ProConList
              pros={[
                "standardized protocol across all servers",
                "remote access, no local filesystem needed",
                "dynamic content — updates without client changes",
              ]}
              cons={[
                "under-defined in spec — \"application driven\" is vague",
                "inconsistent client adoption",
              ]}
            />
          </div>
          {/* Skill References */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-sb-green mb-5">Skill references</h3>
            <ProConList
              pros={[
                "co-located with instructions, git-friendly",
                "no protocol overhead — just read a file",
                "works offline, no server dependency",
              ]}
              cons={[
                "local only — no remote distribution",
                "no dynamic updates without re-downloading",
              ]}
            />
          </div>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 7 — Prompts vs SKILL.md
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 6} className="slide-from-left">

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          MCP <span className="text-foreground">Prompts</span> <span className="text-sb-muted font-normal text-3xl">vs</span> <span className="text-sb-green">SKILL.md</span>
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          Who loads the context — the user or the agent?
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 stagger">
          {/* MCP Prompts */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-muted/40" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-foreground mb-5">MCP prompts</h3>
            <ProConList
              pros={[
                "user-invoked — explicit, predictable",
                "structured parameters with server-side context",
              ]}
              cons={[
                "requires manual invocation every time",
                "no autonomous discovery",
              ]}
            />
          </div>
          {/* SKILL.md */}
          <div className="card-hover rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="accent-bar absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-sb-green mb-5">SKILL.md</h3>
            <ProConList
              pros={[
                "agent-pulled — autonomous discovery",
                "rich content: workflows, conditional logic, hundreds of lines",
              ]}
              cons={[
                "no standardized remote distribution (yet)",
                "no built-in versioning",
              ]}
            />
          </div>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 8 — Different Problems, Different Solutions
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 7}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          Different Problems. <span className="text-sb-green">Different Solutions.</span>
        </h2>
        <p className="mt-3 text-sb-muted text-lg leading-relaxed stagger">
          The primitives overlap on the surface. But they solve fundamentally different problems.
        </p>

        <div className="mt-8 flex gap-8">
          {/* What each solves — compact */}
          <div className="flex-1 flex flex-col gap-5 stagger">
            <div className="rounded-2xl border border-sb-border p-6 bg-sb-card relative overflow-hidden flex-1">
              <div className="absolute top-0 left-0 w-1 h-full bg-foreground/70" />
              <h3 className="font-[var(--font-display)] font-bold text-lg text-foreground mb-2">MCP solves the N&times;M problem</h3>
              <p className="text-sm text-sb-muted leading-relaxed">
                N agents &times; M data sources = unsustainable custom integrations. MCP provides a standard protocol so every agent speaks the same language to every data source.
              </p>
            </div>
            <div className="rounded-2xl border border-sb-border p-6 bg-sb-card relative overflow-hidden flex-1">
              <div className="absolute top-0 left-0 w-1 h-full bg-sb-green" />
              <h3 className="font-[var(--font-display)] font-bold text-lg text-sb-green mb-2">Skills solve context saturation</h3>
              <p className="text-sm text-sb-muted leading-relaxed">
                80 tools can burn <span className="font-semibold text-foreground">30k+ tokens</span> before any user input — up to <span className="font-semibold text-foreground">72%</span> of the context window. <sup className="text-sb-green font-semibold">[1]</sup> Skills use progressive disclosure: lightweight index upfront, full content on demand.
              </p>
            </div>
          </div>

          {/* Rally analogy — revealed on click */}
          <div
            className={`flex-1 ${showAnalogy ? "analogy-reveal" : ""}`}
            style={{
              opacity: showAnalogy ? undefined : 0,
              pointerEvents: showAnalogy ? "auto" : "none",
            }}
          >
            <div className="relative rounded-2xl border border-sb-green/20 bg-sb-green/[0.03] p-8 overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-48 h-48 bg-sb-green/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <h3 className="analogy-child font-[var(--font-display)] font-bold text-3xl leading-tight">
                🏎️ Think of it this way
              </h3>
              <p className="analogy-child mt-4 text-sb-muted leading-relaxed">
                MCP is the <span className="text-foreground font-semibold">driver</span> — executing actions, turning the wheel, hitting the gas.
              </p>
              <p className="analogy-child mt-2 text-sb-muted leading-relaxed">
                Skills are the <span className="text-sb-green font-semibold">co-pilot</span> — reading the map, calling out turns, providing context for what&apos;s ahead.
              </p>
              <p className="analogy-child mt-auto pt-6 text-lg text-foreground font-medium italic leading-relaxed border-l-2 border-sb-green pl-4">
                &ldquo;You would not fire the driver just because the co-pilot knows the way.&rdquo;
              </p>
            </div>
          </div>
        </div>
        <p className="absolute bottom-12 left-20 text-xs text-sb-muted/50">
          <span className="text-sb-green font-semibold">[1]</span> MCP vs CLI, Hugging Face, huggingface.co/blog/nielsr/mcp-vs-cli
        </p>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 9 — Supabase Experience
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 8}>
        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          Our Experience at <span className="text-sb-green">Supabase</span>
        </h2>
        <p className="mt-4 text-sb-muted text-lg leading-relaxed stagger">
          Supabase is the Postgres development platform. Postgres database, Authentication, instant APIs, Edge Functions, Realtime subscriptions, Storage, and Vector embeddings, all in one platform.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 stagger">
          {/* MCP Server */}
          <div className="rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-sb-green mb-2">Our MCP server</h3>
            <p className="text-xs text-sb-muted mb-5">20+ tools including database, edge functions, branching, storage, and more. Highlighting the three most relevant:</p>
            <div className="space-y-3">
              {[
                { fn: "execute_sql", desc: "Run queries against the database" },
                { fn: "get_advisors", desc: "Scan for database performance and security improvements" },
                { fn: "search_docs", desc: "Search Supabase documentation" },
              ].map((tool, i) => (
                <div key={i} className="flex items-center gap-3">
                  <code className="text-xs font-mono bg-sb-green/10 text-sb-green px-2 py-1 rounded border border-sb-green/20 shrink-0">
                    {tool.fn}
                  </code>
                  <span className="text-sm text-sb-muted">{tool.desc}</span>
                </div>
              ))}
            </div>
          </div>
          {/* A Supabase skill */}
          <div className="rounded-2xl border border-sb-border p-8 bg-sb-card relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-xl text-sb-green mb-2">A Supabase skill</h3>
            <p className="text-sm text-sb-muted mb-5">A skill that teaches agents <span className="text-foreground font-medium">how</span> to use those tools:</p>
            <div className="space-y-5">
              {[
                { label: "Search docs before acting", desc: "Verify against current docs, not training data", icon: <svg className="w-5 h-5 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg> },
                { label: "Security checklist", desc: "security_invoker on views, RLS on every table, search_path on functions", icon: <svg className="w-5 h-5 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg> },
                { label: "Opinionated workflows", desc: "Scaffold migrations, run advisors, check the diff", icon: <svg className="w-5 h-5 text-sb-green shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" /></svg> },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  {item.icon}
                  <div>
                    <span className="text-sm font-semibold text-foreground">{item.label}</span>
                    <p className="text-sm text-sb-muted mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 10 — The Context Gap in Action
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 9}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          Same prompt. <span className="text-sb-green">Different context.</span>
        </h2>
        <p className="mt-3 text-sb-muted text-base leading-relaxed stagger">
          We asked two agents the same thing: create a <code className="text-sm bg-sb-surface px-1.5 py-0.5 rounded border border-sb-border font-mono">team_summary_view</code> for a collaborative task board. One had MCP tools. The other had MCP tools <span className="text-foreground font-medium">+ a Supabase skill</span>.
        </p>
        {/* Prompt */}
        <div className="mt-4 rounded-xl border border-sb-green/30 bg-sb-green/[0.03] px-6 py-3 stagger">
          <p className="text-xs font-semibold text-sb-green uppercase tracking-wider mb-1">Prompt</p>
          <p className="text-base text-foreground font-medium italic">&ldquo;Create a team_task_summary view so team members can see how their team is doing.&rdquo;</p>
        </div>
        {/* Comparison */}
        <div className="mt-6 grid grid-cols-2 gap-6 stagger">
          {/* Without Skill */}
          <div className="rounded-2xl border border-sb-border p-6 bg-sb-card relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-sb-muted/40" />
            <h3 className="font-[var(--font-display)] font-bold text-lg text-foreground mb-1">MCP only</h3>
            <p className="text-xs text-sb-muted mb-4">Claude Sonnet 4.6 &mdash; Supabase MCP server, no skill</p>
            <div className="rounded-lg bg-sb-surface border border-sb-border p-3 font-mono text-xs leading-relaxed mb-4">
              <span className="text-sb-muted">create view</span> team_summary_view<br/>
              <span className="text-sb-muted">as select</span> ...
            </div>
            <p className="text-sm text-sb-muted leading-relaxed">
              Missing <code className="text-xs bg-sb-surface px-1 py-0.5 rounded border border-sb-border font-mono">security_invoker</code>. Team members could see <span className="font-semibold text-foreground">all teams&apos; data</span>, not just their own.
            </p>
          </div>
          {/* With Skill */}
          <div className="rounded-2xl border border-sb-border p-6 bg-sb-card relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-sb-green" />
            <h3 className="font-[var(--font-display)] font-bold text-lg text-sb-green mb-1">MCP + Skill</h3>
            <p className="text-xs text-sb-muted mb-4">Claude Sonnet 4.6 &mdash; same MCP server + Supabase skill with security checklist</p>
            <div className="rounded-lg bg-sb-surface border border-sb-border p-3 font-mono text-xs leading-relaxed mb-4">
              <span className="text-sb-muted">create view</span> team_summary_view<br/>
              <span className="text-sb-green font-semibold">with(security_invoker = true)</span><br/>
              <span className="text-sb-muted">as select</span> ...
            </div>
            <p className="text-sm text-sb-muted leading-relaxed">
              The agent found the RLS policies page with the view disclaimer. Each team member only sees <span className="font-semibold text-foreground">their own team&apos;s data</span>.
            </p>
          </div>
        </div>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 11 — Benchmark Results
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 10}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          This pattern <span className="text-sb-green">repeats</span>
        </h2>
        <p className="mt-2 text-sb-muted text-base leading-relaxed max-w-2xl stagger">
          We ran 6 Supabase scenarios across Claude Code and Codex with three conditions: no tools (baseline), MCP tools only, and MCP + Skill. Scored by LLM judge on Braintrust.
        </p>

        {/* Score table */}
        <div className="mt-5 rounded-2xl border border-sb-border bg-sb-card p-5 relative stagger">
          {/* Legend */}
          <div className="absolute top-4 right-5 flex items-center gap-4 text-[10px] text-sb-muted">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sb-green shrink-0" />Supabase-specific tasks (3)</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />Postgres general tasks (3)</span>
          </div>

          <table className="w-full text-xs mt-4">
            <thead>
              <tr className="border-b border-sb-border">
                <th className="text-left py-1.5 pr-3 text-sb-muted font-medium">Agent</th>
                <th className="text-left py-1.5 px-2 text-sb-muted font-medium">Tasks</th>
                <th className="text-center py-1.5 px-3 text-sb-muted font-medium">Baseline</th>
                <th className="text-center py-1.5 px-3 text-sb-muted font-medium">MCP Only</th>
                <th className="text-center py-1.5 px-3 text-sb-green font-medium">MCP + Skill</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {/* ── Claude Code (Opus 4.6) ── */}
              <tr className="border-b border-sb-border/50">
                <td rowSpan={2} className="py-1.5 pr-3 text-foreground font-sans font-medium align-top">Claude Code <span className="text-sb-muted font-normal">(Opus 4.6)</span></td>
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-sb-green"><span className="w-1.5 h-1.5 rounded-full bg-sb-green" />Supabase</span></td>
                <td className="text-center py-1.5 px-3">58%</td>
                <td className="text-center py-1.5 px-3">50%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">67%</td>
              </tr>
              <tr className="border-b border-sb-border/30">
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-indigo-400"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />Postgres</span></td>
                <td className="text-center py-1.5 px-3">58%</td>
                <td className="text-center py-1.5 px-3">50%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">67%</td>
              </tr>
              {/* ── Claude Code (Sonnet 4.6) ── */}
              <tr className="border-b border-sb-border/50">
                <td rowSpan={2} className="py-1.5 pr-3 text-foreground font-sans font-medium align-top">Claude Code <span className="text-sb-muted font-normal">(Sonnet 4.6)</span></td>
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-sb-green"><span className="w-1.5 h-1.5 rounded-full bg-sb-green" />Supabase</span></td>
                <td className="text-center py-1.5 px-3">50%</td>
                <td className="text-center py-1.5 px-3">50%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">67%</td>
              </tr>
              <tr className="border-b border-sb-border/30">
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-indigo-400"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />Postgres</span></td>
                <td className="text-center py-1.5 px-3">42%</td>
                <td className="text-center py-1.5 px-3">67%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">75%</td>
              </tr>
              {/* ── Codex (GPT-5.4) ── */}
              <tr className="border-b border-sb-border/50">
                <td rowSpan={2} className="py-1.5 pr-3 text-foreground font-sans font-medium align-top">Codex <span className="text-sb-muted font-normal">(GPT-5.4)</span></td>
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-sb-green"><span className="w-1.5 h-1.5 rounded-full bg-sb-green" />Supabase</span></td>
                <td className="text-center py-1.5 px-3">75%</td>
                <td className="text-center py-1.5 px-3">67%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">88%</td>
              </tr>
              <tr className="border-b border-sb-border/30">
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-indigo-400"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />Postgres</span></td>
                <td className="text-center py-1.5 px-3">67%</td>
                <td className="text-center py-1.5 px-3">75%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">88%</td>
              </tr>
              {/* ── Codex (GPT-5.4 Mini) ── */}
              <tr className="border-b border-sb-border/50">
                <td rowSpan={2} className="py-1.5 pr-3 text-foreground font-sans font-medium align-top">Codex <span className="text-sb-muted font-normal">(GPT-5.4 Mini)</span></td>
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-sb-green"><span className="w-1.5 h-1.5 rounded-full bg-sb-green" />Supabase</span></td>
                <td className="text-center py-1.5 px-3">42%</td>
                <td className="text-center py-1.5 px-3">58%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">75%</td>
              </tr>
              <tr className="border-b border-sb-border/30">
                <td className="py-1.5 px-2 font-sans text-[10px]"><span className="inline-flex items-center gap-1 text-indigo-400"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />Postgres</span></td>
                <td className="text-center py-1.5 px-3">42%</td>
                <td className="text-center py-1.5 px-3">67%</td>
                <td className="text-center py-1.5 px-3 text-sb-green font-semibold">67%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Efficiency callout */}
        <div className="mt-4 flex gap-8 stagger">
          <div className="flex items-center gap-3">
            <p className="text-[10px] text-sb-muted uppercase tracking-wider font-medium">Avg Turns</p>
            <p className="text-xs"><span className="text-foreground font-medium">Baseline</span> <span className="font-mono">7.8</span> &rarr; <span className="text-foreground font-medium">MCP+Skill</span> <span className="font-mono text-sb-green">11.7</span> <span className="text-sb-muted">(~1.5x)</span></p>
          </div>
          <span className="w-px h-4 bg-sb-border self-center" />
          <div className="flex items-center gap-3">
            <p className="text-[10px] text-sb-muted uppercase tracking-wider font-medium">Avg Tokens</p>
            <p className="text-xs"><span className="text-foreground font-medium">Baseline</span> <span className="font-mono">8.8k</span> &rarr; <span className="text-foreground font-medium">MCP+Skill</span> <span className="font-mono text-sb-green">9.4k</span> <span className="text-sb-muted">(+7%)</span></p>
          </div>
        </div>

        {/* Footnote */}
        <p className="mt-3 text-[11px] text-sb-muted stagger">
          Score = avg Task Completeness (0&ndash;100%) &middot; <span className="text-foreground font-medium">&mdash;</span> = not yet run &middot; Efficiency metrics averaged across completed latest baseline and MCP+Skill runs
        </p>
      </Slide>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 12 — Key Insights
      ══════════════════════════════════════════════════════════════ */}
      <Slide active={current === 11}>

        <h2 className="font-[var(--font-display)] font-extrabold text-5xl tracking-tight stagger">
          What we <span className="text-sb-green">learned</span>
        </h2>

        {/* Three concise takeaways — borderless for breathing room */}
        <div className="mt-10 grid grid-cols-3 gap-10 stagger">
          <div className="flex gap-4">
            <svg className="w-7 h-7 text-sb-green shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
            <div>
              <h3 className="font-[var(--font-display)] font-bold text-lg text-foreground mb-1">MCP alone is not enough</h3>
              <p className="text-sm text-sb-muted leading-relaxed">Without workflows or guidelines, agents are left guessing how to combine tools.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <svg className="w-7 h-7 text-sb-green shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
            <div>
              <h3 className="font-[var(--font-display)] font-bold text-lg text-foreground mb-1">Agents default to training data</h3>
              <p className="text-sm text-sb-muted leading-relaxed">Even with <code className="text-xs bg-sb-surface px-1 py-0.5 rounded border border-sb-border font-mono">search_docs</code> available, the MCP-only agent never called it. Skills steer agents to verify against current docs first.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <svg className="w-7 h-7 text-sb-green shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" /></svg>
            <div>
              <h3 className="font-[var(--font-display)] font-bold text-lg text-foreground mb-1">The bottleneck is context, not capability</h3>
              <p className="text-sm text-sb-muted leading-relaxed">Every model applied <code className="text-xs bg-sb-surface px-1 py-0.5 rounded border border-sb-border font-mono">security_invoker</code> correctly when pointed to the docs. They knew how — they just didn&apos;t know to look.</p>
            </div>
          </div>
        </div>
      </Slide>

      {/* ── Bottom bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-3">
          <Image
            src={dark ? "/slides/supabase-dark.svg" : "/slides/supabase-light.svg"}
            alt="Supabase"
            width={100}
            height={20}
            className="opacity-60"
          />
          <span className="text-xs text-sb-muted/50 font-mono">
            {current + 1}/{TOTAL_SLIDES}
          </span>
        </div>
        <div className="flex">
          {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="flex items-center justify-center h-11 w-6 cursor-pointer"
            >
              <span className={`block h-1 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 bg-sb-green"
                  : i < current
                  ? "w-2 bg-sb-green/30"
                  : "w-2 bg-sb-border"
              }`} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDark((d) => !d)}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-sb-border hover:border-sb-green/40 transition-colors cursor-pointer"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <svg className="w-4 h-4 text-sb-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
            ) : (
              <svg className="w-4 h-4 text-sb-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
            )}
          </button>
          <span className="text-xs text-sb-muted/60 font-mono">
            ← → navigate
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-sb-border/30 z-50">
        <div
          className="h-full bg-sb-green/50 slide-progress"
          style={{ width: `${((current + 1) / TOTAL_SLIDES) * 100}%` }}
        />
      </div>
    </main>
    </>
  );
}
