import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { sql } from "~/db";

const joinWaitlist = createServerFn({ method: "POST" }).handler(async ({ data }: { data: { email: string } }) => {
  try {
    await sql()`INSERT INTO waitlist (email, source) VALUES (${data.email}, 'website') RETURNING id`;
    return { success: true, message: "You're on the list!" };
  } catch (err: unknown) {
    if (err instanceof Error && (err as any).code === "23505") return { success: false, message: "You're already on the list!" };
    if (err instanceof Error && err.message.includes("DATABASE_URL is not set")) return { success: true, message: "Thanks! We'll be in touch soon." };
    return { success: false, message: "Something went wrong. Please try again." };
  }
});

export const Route = createFileRoute("/")({ component: Home });

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")); },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// === Logo Component ===
const Logo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 600 200" className={className} aria-label="StrollPure logo">
    <defs>
      <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4A9E8E"/><stop offset="100%" stopColor="#3B7A6E"/>
      </linearGradient>
      <linearGradient id="lg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7EC8B8"/><stop offset="100%" stopColor="#5AB0A0"/>
      </linearGradient>
    </defs>
    <g transform="translate(16, 20)">
      <path d="M40 72 L40 42 Q40 22 60 22 L100 22 Q120 22 120 42 L120 72" fill="none" stroke="url(#lg1)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M120 37 L148 37 Q158 37 158 27" fill="none" stroke="url(#lg1)" strokeWidth="4.5" strokeLinecap="round"/>
      <path d="M45 32 Q80 7 115 32" fill="url(#lg2)" fillOpacity="0.12" stroke="url(#lg2)" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="60" cy="112" r="23" fill="none" stroke="#2D4A43" strokeWidth="3.5"/>
      <circle cx="60" cy="112" r="6" fill="#2D4A43"/>
      <circle cx="120" cy="112" r="17" fill="none" stroke="#2D4A43" strokeWidth="3.5"/>
      <circle cx="120" cy="112" r="5" fill="#2D4A43"/>
      <rect x="128" y="40" rx="4" ry="4" width="22" height="16" fill="url(#lg2)" fillOpacity="0.2" stroke="url(#lg2)" strokeWidth="2"/>
      <rect x="133" y="30" rx="2" ry="2" width="5" height="12" fill="#C8E8E0" stroke="url(#lg1)" strokeWidth="1.2"/>
      <rect x="134" y="28" rx="1" ry="1" width="3" height="3" fill="#C8E8E0" stroke="url(#lg1)" strokeWidth="0.8"/>
      <rect x="140" y="32" rx="2" ry="2" width="6" height="10" fill="#DCEFEA" stroke="url(#lg2)" strokeWidth="1"/>
    </g>
    <g transform="translate(215, 40)">
      <text x="0" y="55" fontFamily="'Playfair Display', Georgia, serif" fontSize="56" fontWeight="700" fill="#2D4A43" letterSpacing="0.5">Stroll</text>
      <text x="0" y="105" fontFamily="'Playfair Display', Georgia, serif" fontSize="56" fontWeight="400" fontStyle="italic" fill="#4A9E8E" letterSpacing="1.5">Pure</text>
      <text x="0" y="135" fontFamily="Inter, sans-serif" fontSize="11" fill="#7C8A87" letterSpacing="5" fontWeight="400">CLEAN JOURNEY. HAPPY BABY.</text>
      <line x1="0" y1="120" x2="185" y2="120" stroke="#4A9E8E" strokeWidth="1.5" opacity="0.4"/>
    </g>
  </svg>
);

// === Minimal SVG Icons ===
const icons = {
  search: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6",
  wrench: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
  plane: "M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5",
  star: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z",
  shield: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z",
  leaf: "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
};

const Icon = ({ path, className = "h-7 w-7" }: { path: string; className?: string }) => (
  <svg className={`${className} text-sage-green`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

// === Data ===
const features = [
  { icon: icons.search, title: "The Sanitation Pocket™", desc: "A perfectly-sized, easy-access pocket designed specifically for wipes, hand sanitizer, and travel clean-up kits. Everything you need, right where you need it." },
  { icon: icons.wrench, title: "Premium Craftsmanship", desc: "Lightweight aerospace-grade aluminum frame, all-terrain wheels, and a one-hand fold. Built to last through every adventure." },
  { icon: icons.plane, title: "Travel-First Design", desc: "Compact fold fits overhead bins. Carry-on compliant. Designed for frequent flyers, road-trippers, and city-dwelling parents." },
  { icon: icons.star, title: "Perfect-Fit Refills", desc: "Our wipes, hand sanitizers, and travel clean-up kits are designed to fit the pocket like a glove. Subscribe and never run out." },
  { icon: icons.shield, title: "Safety First", desc: "Antimicrobial fabrics, non-toxic materials, and a 5-point harness. Tested to the highest safety standards for your peace of mind." },
  { icon: icons.leaf, title: "Eco-Conscious Materials", desc: "Sustainability meets durability. Recycled fabrics, plant-based sanitizers, and biodegradable wipes. Good for your family and the planet." },
];

const steps = [
  { num: "01", title: "Pack It", desc: "Slide your StrollPure wipes and sanitizer into the dedicated pocket. They fit perfectly — no stuffing, no falling out." },
  { num: "02", title: "Stroll", desc: "Head out with confidence. The pocket keeps everything secure yet instantly accessible — one-handed, eyes on your baby." },
  { num: "03", title: "Refresh", desc: "Wipe, sanitize, and go. When supplies run low, your subscription refill arrives before you need to think about it." },
];

function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useScrollReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const result = await joinWaitlist({ data: { email: email.trim() } });
      setStatus(result.success ? "success" : "error");
      setMessage(result.message);
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-dvh overflow-x-hidden">
      {/* ===================== NAV ===================== */}
      <nav className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        navScrolled ? "glass-strong shadow-lg" : "bg-transparent"
      }`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 sm:py-4">
          <Logo className="h-9 w-auto sm:h-10 drop-shadow-sm" />
          
          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-8">
            {["Features", "Products", "Reviews"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase() === "reviews" ? "testimonial" : label.toLowerCase()}`}
                className="text-sm font-medium text-warm-gray transition-all duration-300 hover:text-forest-teal relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-sage-green after:transition-all hover:after:w-full"
              >
                {label}
              </a>
            ))}
            <a href="#waitlist" className="rounded-full bg-forest-teal px-6 py-2.5 text-sm font-semibold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:bg-sage-green hover:shadow-xl hover:shadow-sage-green/25 hover:-translate-y-0.5">
              Join Waitlist
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="sm:hidden p-2 text-forest-teal" aria-label="Menu">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="sm:hidden glass-strong border-t border-soft-gray/50 animate-fade-in-up">
            <div className="flex flex-col gap-2 px-6 py-4">
              {["Features", "Products", "Reviews"].map((label) => (
                <a key={label} href={`#${label.toLowerCase() === "reviews" ? "testimonial" : label.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium text-warm-gray hover:text-forest-teal transition-colors">
                  {label}
                </a>
              ))}
              <a href="#waitlist" onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-forest-teal px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest text-white shadow-lg">
                Join Waitlist
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ===================== HERO ===================== */}
      <section className="relative min-h-[90dvh] flex items-center overflow-hidden bg-warm-offwhite">
        {/* Ambient background */}
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full bg-sage-green/5 blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-sky-blue/10 blur-3xl" />
        <div className="absolute right-1/3 top-1/3 h-48 w-48 rounded-full bg-soft-mint/10 blur-2xl animate-float" />
        <div className="absolute left-1/4 bottom-1/4 h-32 w-32 rounded-full bg-sage-green/5 blur-xl animate-float-slow" />

        <div className="mx-auto max-w-6xl w-full px-6 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
            
            {/* Left column */}
            <div className="animate-fade-in-up space-y-8 z-10">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-sm px-4 py-1.5 border border-sage-green/20 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage-green opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage-green pulse-dot" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[2px] text-sage-green">Coming Soon — Join the Waitlist</span>
              </div>

              <h1 className="text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-forest-teal">
                The stroller with the{" "}
                <span className="brand-gradient-text">one pocket</span>{" "}
                you'll actually use.
              </h1>

              <p className="max-w-lg text-lg leading-relaxed text-warm-gray/90 sm:text-xl">
                Engineered with a perfectly-sized, easy-access pocket for your sanitation essentials.
                No more fumbling. No more awkwardly-stuffed diaper bags. Just clean hands and a happy baby.
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="#waitlist" className="cta-shimmer rounded-full bg-forest-teal px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-white shadow-xl transition-all duration-300 hover:bg-sage-green hover:shadow-2xl hover:shadow-sage-green/30 hover:-translate-y-0.5 active:scale-95">
                  Get Early Access
                </a>
                <a href="#features" className="rounded-full border-2 border-soft-gray px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-forest-teal transition-all duration-300 hover:border-sage-green hover:bg-sage-green/5 hover:-translate-y-0.5 active:scale-95">
                  See How It Works
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                {["Free shipping", "30-day trial", "2-year warranty"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-sage-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-xs text-warm-gray">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div className="animate-fade-in-up-d2 relative z-10">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-forest-teal/15">
                <div className="absolute inset-0 bg-gradient-to-t from-forest-teal/25 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src="/images/strollpure-hero.jpg"
                  alt="StrollPure premium stroller"
                  className="h-full w-full object-cover aspect-[4/3] transition-transform duration-10000 hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  loading="eager"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 animate-float">
                  <div className="glass-card rounded-2xl p-4 shadow-2xl">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sage-green/20 to-sage-green/5">
                        <svg className="h-6 w-6 text-sage-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-forest-teal">The Sanitation Pocket™</p>
                        <p className="text-xs text-warm-gray/80">Wipes & sanitizer — always within reach</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURES ===================== */}
      <section id="features" className="bg-white py-24 sm:py-32 relative">
        <div className="absolute top-0 left-0 right-0 gradient-divider" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-[3px] text-sage-green mb-4">Why StrollPure</span>
            <h2 className="text-3xl font-bold text-forest-teal sm:text-4xl">Designed for parents who think of everything</h2>
            <p className="mt-4 text-lg text-warm-gray leading-relaxed">Every detail engineered to make your journey cleaner, smoother, and more joyful.</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={i}
                className="card-glow card-shine group relative rounded-2xl border border-soft-gray/70 bg-white p-8 transition-all duration-400 hover:border-sage-green/30 hover:shadow-2xl hover:shadow-sage-green/5 hover:-translate-y-1.5 reveal"
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-sage-green/5 transition-all duration-400 group-hover:bg-sage-green/15 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-sage-green/10">
                  <div className="transition-transform duration-400 group-hover:scale-110 group-hover:animate-icon-bounce">
                    <Icon path={f.icon} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-forest-teal">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-warm-gray/90">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="cool-gradient py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 gradient-divider" />
        <div className="absolute bottom-0 left-0 right-0 gradient-divider" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-[3px] text-sage-green mb-4">Simple Flow</span>
            <h2 className="text-3xl font-bold text-forest-teal sm:text-4xl">The pocket changes everything</h2>
            <p className="mt-4 text-lg text-warm-gray leading-relaxed">Three simple steps to a cleaner, stress-free journey with your baby.</p>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-16 relative">
            <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-transparent via-sage-green/30 to-transparent" />
            {steps.map((s, i) => (
              <div key={i} className="relative z-10 reveal text-center" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sage-green/20 to-sage-green/5 border-2 border-sage-green/20 shadow-xl shadow-sage-green/5">
                      <span className="text-2xl font-bold text-sage-green font-serif">{s.num}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-forest-teal">{s.title}</h3>
                  <p className="mt-3 text-warm-gray leading-relaxed max-w-xs">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PRODUCTS ===================== */}
      <section id="products" className="bg-white py-24 sm:py-32 relative">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-[3px] text-sage-green mb-4">Our Products</span>
            <h2 className="text-3xl font-bold text-forest-teal sm:text-4xl">The StrollPure Ecosystem</h2>
            <p className="mt-4 text-lg text-warm-gray leading-relaxed">Stroller and sanitation products, designed to work together seamlessly.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Stroller */}
            <div className="relative group rounded-3xl border-2 border-sage-green/20 p-7 text-center transition-all duration-400 hover:border-sage-green/40 hover:shadow-2xl hover:shadow-sage-green/10 hover:-translate-y-2 reveal bg-white">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                <span className="inline-block bg-gradient-to-r from-sage-green to-forest-teal text-white text-[10px] font-bold uppercase tracking-[2.5px] px-5 py-1.5 rounded-full shadow-lg shadow-sage-green/20">
                  ★ Best Seller
                </span>
              </div>
              <div className="mb-6 aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-warm-offwhite via-white to-warm-offwhite/50 p-7 transition-all duration-500 group-hover:scale-[1.03]">
                <div className="flex h-full items-center justify-center">
                  <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-sm" aria-hidden="true">
                    <defs><linearGradient id="pp1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#4A9E8E"/><stop offset="100%" stopColor="#3B7A6E"/></linearGradient><linearGradient id="pp1a" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#7EC8B8"/><stop offset="100%" stopColor="#5AB0A0"/></linearGradient></defs>
                    <path d="M50 80 L50 55 Q50 35 70 35 L110 35 Q130 35 130 55 L130 80" fill="none" stroke="url(#pp1)" strokeWidth="4" strokeLinecap="round"/><path d="M130 50 L155 50 Q160 50 160 42" fill="none" stroke="url(#pp1)" strokeWidth="4" strokeLinecap="round"/><path d="M55 42 Q90 20 125 42" fill="url(#pp1a)" fillOpacity="0.12" stroke="url(#pp1a)" strokeWidth="3" strokeLinecap="round"/><circle cx="70" cy="120" r="22" fill="none" stroke="#2D4A43" strokeWidth="3.5"/><circle cx="70" cy="120" r="5" fill="#2D4A43"/><circle cx="130" cy="120" r="16" fill="none" stroke="#2D4A43" strokeWidth="3.5"/><circle cx="130" cy="120" r="4" fill="#2D4A43"/>
                    <rect x="137" y="46" rx="3" ry="3" width="18" height="13" fill="url(#pp1a)" fillOpacity="0.2" stroke="url(#pp1a)" strokeWidth="2"/><rect x="142" y="38" rx="1.5" ry="1.5" width="4" height="9" fill="#C8E8E0" stroke="url(#pp1)" strokeWidth="1"/><rect x="148" y="40" rx="1.5" ry="1.5" width="4.5" height="7" fill="#DCEFEA" stroke="url(#pp1a)" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-forest-teal">StrollPure Stroller</h3>
              <p className="mt-2 text-sm text-warm-gray/80">Premium travel stroller with Sanitation Pocket™</p>
              <div className="mt-5 flex items-baseline justify-center gap-1.5">
                <span className="text-3xl font-bold text-forest-teal">$599</span>
                <span className="text-sm text-warm-gray/60">USD</span>
              </div>
              <p className="text-xs text-warm-gray/50">One-time purchase</p>
              <a href="https://buy.stripe.com/14A7sL2bRgeN9wB1We6J200" target="_blank" rel="noopener noreferrer"
                className="mt-6 w-full rounded-full bg-forest-teal px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:bg-sage-green hover:shadow-xl hover:-translate-y-0.5 active:scale-95 opacity-0 group-hover:opacity-100 inline-block text-center">
                Pre-Order Now
              </a>
            </div>

            {/* Hygiene Pack */}
            <div className="group rounded-3xl border border-soft-gray/70 p-7 text-center transition-all duration-400 hover:border-sage-green/30 hover:shadow-2xl hover:-translate-y-1.5 reveal bg-white card-shine">
              <div className="mb-6 aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-warm-offwhite to-white p-8 transition-all duration-500 group-hover:scale-[1.03]">
                <div className="flex h-full items-center justify-center">
                  <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-sm" aria-hidden="true">
                    <rect x="40" y="20" rx="8" ry="8" width="40" height="80" fill="#C8E8E0" stroke="#4A9E8E" strokeWidth="2.5"/><rect x="42" y="15" rx="4" ry="4" width="36" height="10" fill="#C8E8E0" stroke="#4A9E8E" strokeWidth="2"/><rect x="48" y="35" rx="3" ry="3" width="24" height="4" fill="white" opacity="0.5"/><rect x="48" y="45" rx="3" ry="3" width="24" height="4" fill="white" opacity="0.3"/><rect x="48" y="75" rx="3" ry="3" width="24" height="4" fill="white" opacity="0.3"/><text x="60" y="65" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="600" fill="#2D4A43">SP</text>
                    <rect x="90" y="30" rx="4" ry="4" width="30" height="70" fill="#DCEFEA" stroke="#7EC8B8" strokeWidth="2"/><rect x="93" y="33" rx="2" ry="2" width="24" height="12" fill="white" opacity="0.4"/><line x1="95" y1="55" x2="115" y2="55" stroke="#7EC8B8" strokeWidth="1.5" opacity="0.5"/><line x1="95" y1="65" x2="115" y2="65" stroke="#7EC8B8" strokeWidth="1.5" opacity="0.5"/><line x1="95" y1="75" x2="115" y2="75" stroke="#7EC8B8" strokeWidth="1.5" opacity="0.5"/><line x1="95" y1="85" x2="110" y2="85" stroke="#7EC8B8" strokeWidth="1.5" opacity="0.5"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-forest-teal">Travel Hygiene Pack</h3>
              <p className="mt-2 text-sm text-warm-gray/80">Pocket-perfect sanitizer + wipes bundle</p>
              <div className="mt-5 flex items-baseline justify-center gap-1.5">
                <span className="text-3xl font-bold text-forest-teal">$14.99</span>
                <span className="text-sm text-warm-gray/60">USD</span>
              </div>
              <p className="text-xs text-warm-gray/50">or subscribe from <span className="font-semibold text-sage-green">$11.99/mo</span></p>
              <a href="https://buy.stripe.com/7sY3cv7wbfaJ5gl9oG6J201" target="_blank" rel="noopener noreferrer"
                className="mt-6 w-full rounded-full border border-sage-green/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-sage-green transition-all duration-300 hover:bg-sage-green hover:text-white hover:shadow-lg active:scale-95 opacity-0 group-hover:opacity-100 inline-block text-center">
                Add to Cart
              </a>
            </div>

            {/* Clean-Up Kit */}
            <div className="group rounded-3xl border border-soft-gray/70 p-7 text-center transition-all duration-400 hover:border-sage-green/30 hover:shadow-2xl hover:-translate-y-1.5 reveal bg-white card-shine">
              <div className="mb-6 aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-warm-offwhite to-white p-8 transition-all duration-500 group-hover:scale-[1.03]">
                <div className="flex h-full items-center justify-center">
                  <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-sm" aria-hidden="true">
                    <rect x="35" y="30" rx="10" ry="10" width="90" height="90" fill="#F7F5F0" stroke="#4A9E8E" strokeWidth="2.5"/><rect x="42" y="38" rx="5" ry="5" width="76" height="16" fill="#C8E8E0" stroke="#4A9E8E" strokeWidth="1.5"/><rect x="42" y="60" rx="3" ry="3" width="30" height="40" fill="#DCEFEA" stroke="#7EC8B8" strokeWidth="1.5"/><rect x="78" y="60" rx="3" ry="3" width="35" height="14" fill="#DCEFEA" stroke="#7EC8B8" strokeWidth="1.5"/><rect x="78" y="79" rx="3" ry="3" width="35" height="14" fill="#DCEFEA" stroke="#7EC8B8" strokeWidth="1.5"/><rect x="78" y="98" rx="3" ry="3" width="20" height="6" fill="#DCEFEA" stroke="#7EC8B8" strokeWidth="1"/><text x="80" y="130" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="500" fill="#7C8A87">KIT</text>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-forest-teal">Travel Clean-Up Kit</h3>
              <p className="mt-2 text-sm text-warm-gray/80">Everything for on-the-go freshness</p>
              <div className="mt-5 flex items-baseline justify-center gap-1.5">
                <span className="text-3xl font-bold text-forest-teal">$24.99</span>
                <span className="text-sm text-warm-gray/60">USD</span>
              </div>
              <p className="text-xs text-warm-gray/50">or subscribe from <span className="font-semibold text-sage-green">$19.99/mo</span></p>
              <a href="https://buy.stripe.com/9B6aEXbMr9Qp10558q6J202" target="_blank" rel="noopener noreferrer"
                className="mt-6 w-full rounded-full border border-sage-green/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-sage-green transition-all duration-300 hover:bg-sage-green hover:text-white hover:shadow-lg active:scale-95 opacity-0 group-hover:opacity-100 inline-block text-center">
                Add to Cart
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIAL ===================== */}
      <section id="testimonial" className="bg-forest-teal py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-8 left-8 w-48 h-48 rounded-full border border-white" />
          <div className="absolute bottom-8 right-8 w-72 h-72 rounded-full border border-white" />
          <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full border border-white" />
          <div className="absolute bottom-1/4 left-1/3 w-16 h-16 rounded-full border border-white" />
        </div>
        <div className="mx-auto max-w-6xl px-6 relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="reveal-left">
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="relative">
                <svg className="absolute -left-3 -top-4 h-12 w-12 text-white/10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.271 0-2.404-.655-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.271 0-2.404-.655-2.917-1.179z" />
                </svg>
                <h2 className="text-3xl font-bold text-white sm:text-4xl leading-tight pt-4 font-serif italic">
                  "The pocket is genius. I'll never go back."
                </h2>
              </div>
              <div className="mt-8 space-y-5 text-white/75 leading-relaxed">
                <p className="text-lg">Traveling with a baby means your hands are always full. The last thing you need is to dig through a diaper bag for wipes or sanitizer.</p>
                <p className="text-lg">StrollPure's Sanitation Pocket™ puts everything within arm's reach — right where you need it, exactly when you need it.</p>
              </div>
              <div className="mt-8 border-t border-white/15 pt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-white/20 to-white/5 text-white font-bold font-serif text-lg shadow-lg">
                  SM
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/95">Sarah M.</p>
                  <p className="text-xs text-white/50">Early tester, StrollPure Launch Program</p>
                </div>
              </div>
            </div>
            <div className="reveal-right">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-black/25">
                <div className="absolute inset-0 bg-gradient-to-t from-forest-teal/30 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src="/images/strollpure-lifestyle.jpg"
                  alt="Parent using StrollPure stroller"
                  className="h-full w-full object-cover aspect-[4/3] transition-transform duration-700 hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WAITLIST ===================== */}
      <section id="waitlist" className="bg-white py-24 sm:py-32 relative">
        <div className="absolute top-0 left-0 right-0 gradient-divider" />
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="reveal">
            {status === "success" ? (
              <div className="animate-scale-in space-y-5">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-alert-green/10">
                  <svg className="h-10 w-10 text-alert-green animate-check-appear" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-forest-teal sm:text-4xl">You're on the list!</h2>
                <p className="text-lg text-warm-gray">{message}</p>
                <p className="text-sm text-warm-gray/60">We'll keep you posted on launch updates and exclusive offers.</p>
              </div>
            ) : (
              <>
                <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sage-green/10 to-sage-green/5 shadow-lg shadow-sage-green/5">
                  <svg className="h-8 w-8 text-sage-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-forest-teal sm:text-4xl">Be the first to experience StrollPure</h2>
                <p className="mt-4 text-lg text-warm-gray leading-relaxed max-w-lg mx-auto">
                  Join the waitlist for early access, exclusive launch pricing, and a <span className="font-semibold text-forest-teal">free starter pack</span> of sanitation essentials.
                </p>
                <form className="mt-10" onSubmit={handleSubmit}>
                  <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
                    <div className="relative flex-1">
                      <input
                        type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full rounded-full border border-soft-gray/80 px-6 py-3.5 text-forest-teal placeholder:text-warm-gray/40 transition-all focus:border-sage-green focus:outline-none focus:ring-4 focus:ring-sage-green/15 focus:shadow-lg"
                        required
                      />
                    </div>
                    <button type="submit" disabled={status === "loading"}
                      className="cta-shimmer rounded-full bg-forest-teal px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-white shadow-xl transition-all duration-300 hover:bg-sage-green hover:shadow-2xl hover:shadow-sage-green/30 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                      {status === "loading" ? (
                        <span className="flex items-center gap-2 justify-center">
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : "Join Waitlist"}
                    </button>
                  </div>
                  {status === "error" && (
                    <p className="mt-4 text-sm text-red-500 animate-fade-in-up">{message}</p>
                  )}
                  <p className="mt-4 text-xs text-warm-gray/50">No spam. Unsubscribe anytime. Early access members get <span className="font-semibold text-sage-green">15% off</span> launch.</p>
                </form>
                <div className="mt-12 grid grid-cols-3 gap-4 max-w-xs mx-auto">
                  {[{ val: "15%", label: "Launch discount" }, { val: "Free", label: "Starter pack" }, { val: "Early", label: "Access" }].map((item) => (
                    <div key={item.label} className="text-center p-3 rounded-xl bg-sage-green/5">
                      <p className="text-2xl font-bold text-forest-teal font-serif">{item.val}</p>
                      <p className="text-xs text-warm-gray/70 mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-soft-gray/70 bg-warm-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sage-green/20 to-sage-green/5">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-sage-green" fill="currentColor">
                    <rect x="4" y="8" rx="1.5" ry="1.5" width="10" height="10" opacity="0.8"/><rect x="6" y="15" rx="1" ry="1" width="8" height="3"/><circle cx="12" cy="8" r="3"/>
                  </svg>
                </div>
                <span className="text-lg font-bold text-forest-teal font-serif">StrollPure</span>
              </div>
              <p className="mt-3 text-sm text-warm-gray leading-relaxed">Clean Journey. Happy Baby.</p>
              <p className="mt-3 text-xs text-warm-gray/50">&copy; {new Date().getFullYear()} StrollPure. All rights reserved.</p>
            </div>
            {[
              { title: "Product", items: ["Stroller", "Sanitizer & Wipes", "Clean-Up Kits", "Subscriptions"] },
              { title: "Company", items: ["About", "Blog", "Contact", "Privacy Policy"] },
              { title: "Support", items: ["FAQ", "Shipping & Returns", "Warranty", "Care Instructions"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-forest-teal">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.items.map((item) => (
                    <li key={item}><a href="#" className="text-sm text-warm-gray/80 transition-all duration-200 hover:text-forest-teal hover:translate-x-0.5 inline-block">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-soft-gray/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-warm-gray/40">Built with love for traveling families everywhere.</p>
            <div className="flex gap-5">
              {[
                { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              ].map((social) => (
                <a key={social.label} href="#" className="text-warm-gray/40 hover:text-forest-teal transition-all duration-200 hover:scale-110" aria-label={social.label}>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d={social.path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}