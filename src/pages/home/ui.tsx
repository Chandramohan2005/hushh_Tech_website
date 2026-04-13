/**
 * Home Page — UI / Presentation
 * Responsive layout: mobile-first → full desktop at md/lg breakpoints.
 *
 * Apple iOS Core App Colors:
 * - System Blue (#0066CC) for interactive elements
 * - System Green (#34C759) for success/verified
 * - Athens Gray (#F5F5F7) for card backgrounds
 * - Shark (#1D1D1F) for dark surfaces
 *
 * Typography: Proper English capitalization (sentence/title case).
 * Logic stays in logic.ts — zero changes there.
 */
import { useHomeLogic } from "./logic";
import HushhTechHeader from "../../components/hushh-tech-header/HushhTechHeader";
import HushhTechFooter, {
  HushhFooterTab,
} from "../../components/hushh-tech-footer/HushhTechFooter";
import HushhTechCta, {
  HushhTechCtaVariant,
} from "../../components/hushh-tech-cta/HushhTechCta";

/* ── Consistent heading style (same as onboarding/profile) ── */
const playfair = { fontFamily: "'Playfair Display', serif" };

export default function HomePage() {
  const { session, primaryCTA, onNavigate } = useHomeLogic();

  return (
    <div
      data-page="home"
      className="bg-white antialiased text-gray-900 min-h-screen flex flex-col relative selection:bg-hushh-blue selection:text-white"
    >
      {/* ═══ Header (fixed to top with ticker) ═══ */}
      <HushhTechHeader />

      {/* ═══ Main Content — responsive max-w-7xl desktop layout ═══ */}
      <main className="flex-1 flex flex-col gap-16 md:gap-24 pb-24 md:pb-16">

        {/* ── Hero Section ── */}
        <section className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full pt-8 md:pt-16">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-block px-3 py-1 mb-6 border border-hushh-blue/20 rounded-full bg-hushh-blue/5">
                <span className="text-[10px] tracking-widest uppercase font-medium text-hushh-blue flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-hushh-blue rounded-full" />
                  AI-Powered Investing
                </span>
              </div>
              <h1
                className="text-[2.75rem] md:text-[4rem] lg:text-[5rem] leading-[1.05] font-normal text-black tracking-tight font-serif mb-6"
                style={playfair}
              >
                Investing in{" "}
                <span className="text-gray-400 italic font-light">the Future.</span>
              </h1>
              <p className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-lg mb-8">
                The world's first AI-powered Berkshire Hathaway. Merging rigorous
                data science with human wisdom.
              </p>
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={primaryCTA.action}
                  disabled={primaryCTA.loading}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black text-white font-semibold text-[15px] hover:bg-black/80 transition-all disabled:opacity-60"
                >
                  {primaryCTA.text}
                  <span className="material-symbols-outlined thin-icon text-lg">arrow_forward</span>
                </button>
                <button
                  onClick={() => onNavigate("/discover-fund-a")}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-900 font-semibold text-[15px] hover:border-gray-400 transition-all"
                >
                  Discover Fund A
                </button>
              </div>
            </div>

            {/* Right: Feature cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-ios-gray-bg p-6 rounded-2xl border border-gray-200/60 flex flex-col justify-between min-h-[200px] hover:border-hushh-blue/30 transition-colors">
                <span className="material-symbols-outlined thin-icon text-3xl mb-4 text-hushh-blue">
                  neurology
                </span>
                <div>
                  <h3
                    className="text-lg font-medium mb-2 font-serif"
                    style={playfair}
                  >
                    AI-Powered
                  </h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">
                    Institutional analytics processing millions of signals.
                  </p>
                </div>
              </div>
              <div className="bg-ios-gray-bg p-6 rounded-2xl border border-gray-200/60 flex flex-col justify-between min-h-[200px] hover:border-hushh-blue/30 transition-colors">
                <span className="material-symbols-outlined thin-icon text-3xl mb-4 text-ios-dark">
                  supervised_user_circle
                </span>
                <div>
                  <h3
                    className="text-lg font-medium mb-2 font-serif"
                    style={playfair}
                  >
                    Human-Led
                  </h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">
                    Seasoned oversight ensuring long-term strategic vision.
                  </p>
                </div>
              </div>
              <div className="bg-ios-gray-bg p-6 rounded-2xl border border-gray-200/60 flex flex-col justify-between min-h-[200px] hover:border-hushh-blue/30 transition-colors">
                <span className="material-symbols-outlined thin-icon text-3xl mb-4 text-ios-green">
                  verified_user
                </span>
                <div>
                  <h3
                    className="text-lg font-medium mb-2 font-serif"
                    style={playfair}
                  >
                    SEC Registered
                  </h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">
                    Fully regulated and compliant investment advisor.
                  </p>
                </div>
              </div>
              <div className="bg-ios-gray-bg p-6 rounded-2xl border border-gray-200/60 flex flex-col justify-between min-h-[200px] hover:border-hushh-blue/30 transition-colors">
                <span className="material-symbols-outlined thin-icon text-3xl mb-4 text-hushh-blue">
                  lock
                </span>
                <div>
                  <h3
                    className="text-lg font-medium mb-2 font-serif"
                    style={playfair}
                  >
                    Bank-Level Security
                  </h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">
                    Enterprise encryption protecting your wealth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Trust Strip ── */}
        <section className="border-t border-b border-gray-100 py-5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex flex-wrap justify-center md:justify-start items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined thin-icon text-lg text-ios-green">verified_user</span>
              <span className="text-[10px] font-medium tracking-widest uppercase text-gray-400">SEC Registered</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined thin-icon text-lg text-hushh-blue">lock</span>
              <span className="text-[10px] font-medium tracking-widest uppercase text-gray-400">Bank Level Security</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined thin-icon text-lg text-ios-yellow">workspace_premium</span>
              <span className="text-[10px] font-medium tracking-widest uppercase text-gray-400">Expert Vetted</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined thin-icon text-lg text-hushh-blue">analytics</span>
              <span className="text-[10px] font-medium tracking-widest uppercase text-gray-400">Data Driven</span>
            </div>
          </div>
        </section>

        {/* ── The Hushh Advantage ── */}
        <section className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-medium">Why Hushh</p>
          <h2
            className="text-2xl md:text-4xl font-medium mb-10 md:mb-14 tracking-tight font-serif"
            style={playfair}
          >
            The Hushh Advantage
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: "analytics", color: "text-hushh-blue", bg: "bg-hushh-blue/10", title: "Data Driven", desc: "Decisions based on facts, not emotions." },
              { icon: "savings", color: "text-ios-green", bg: "bg-ios-green/10", title: "Low Fees", desc: "More of your returns stay in your pocket." },
              { icon: "workspace_premium", color: "text-ios-yellow", bg: "bg-ios-yellow/10", title: "Expert Vetted", desc: "Top-tier financial minds at work." },
              { icon: "autorenew", color: "text-hushh-blue", bg: "bg-hushh-blue/10", title: "Automated", desc: "Set it and forget it peace of mind." },
            ].map((item) => (
              <div key={item.icon} className="flex flex-col items-center text-center gap-4">
                <div className={`w-14 h-14 rounded-full border border-gray-200/60 flex items-center justify-center ${item.bg}`}>
                  <span className={`material-symbols-outlined thin-icon text-2xl ${item.color}`}>{item.icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm md:text-base mb-1">{item.title}</h4>
                  <p className="text-xs md:text-[13px] text-gray-500 font-light max-w-[140px] mx-auto">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Fund A Card + Feature Grid (desktop: 2-col, mobile: stacked) ── */}
        <section className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Fund A Card */}
            <div className="bg-ios-dark text-white p-8 md:p-10 rounded-2xl relative overflow-hidden shadow-2xl">
              {/* Glow effects */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-hushh-blue/15 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-hushh-blue/5 to-transparent" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-medium tracking-widest uppercase text-white/50 mb-1 block">
                      Flagship Product
                    </span>
                    <h2
                      className="text-4xl md:text-5xl font-medium font-serif"
                      style={playfair}
                    >
                      Fund A
                    </h2>
                  </div>
                  <span className="bg-hushh-blue/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider border border-hushh-blue/30 text-hushh-blue">
                    High Growth
                  </span>
                </div>

                <div className="space-y-6 my-2">
                  <div>
                    <span className="text-xs text-white/50 block mb-1">Target Net IRR</span>
                    <span className="text-[56px] font-serif font-light tracking-tighter text-ios-green leading-none" style={playfair}>
                      18–23%
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-white/50 block mb-1">Inception Year</span>
                    <span className="font-serif text-[40px] leading-none" style={playfair}>2024</span>
                  </div>
                </div>

                <div
                  className="pt-4 border-t border-white/10 flex items-center justify-between group cursor-pointer"
                  onClick={() => onNavigate("/discover-fund-a")}
                  role="button"
                  tabIndex={0}
                  aria-label="View performance details"
                  onKeyDown={(e) => { if (e.key === 'Enter') onNavigate("/discover-fund-a"); }}
                >
                  <span className="text-xs font-medium tracking-wide uppercase text-hushh-blue">
                    Performance Details
                  </span>
                  <span className="material-symbols-outlined thin-icon text-sm text-hushh-blue group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "rocket_launch", color: "text-hushh-blue", title: "High Growth", desc: "Accelerated returns strategy" },
                { icon: "pie_chart", color: "text-ios-yellow", title: "Diversified", desc: "Multi-sector allocation" },
                { icon: "trending_up", color: "text-ios-green", title: "Liquid", desc: "Quarterly redemption windows" },
                { icon: "security", color: "text-hushh-blue", title: "Secure", desc: "Regulated custodian assets" },
              ].map((item) => (
                <div key={item.icon} className="bg-ios-gray-bg border border-gray-200/60 p-6 rounded-2xl hover:border-hushh-blue/30 transition-colors">
                  <span className={`material-symbols-outlined thin-icon text-2xl ${item.color} mb-3 block`}>
                    {item.icon}
                  </span>
                  <h5 className="font-semibold text-sm md:text-base mb-1">{item.title}</h5>
                  <p className="text-xs md:text-[13px] text-gray-500 font-light">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTAs ── */}
        <section className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigate("/discover-fund-a")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black text-white font-semibold text-[15px] hover:bg-black/80 transition-all"
            >
              Explore Our Approach
              <span className="material-symbols-outlined thin-icon text-lg">arrow_right_alt</span>
            </button>
            <button
              onClick={() => onNavigate("/community")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-900 font-semibold text-[15px] hover:border-gray-400 transition-all"
            >
              Learn More
            </button>
          </div>
        </section>

        {/* ── Disclaimer ── */}
        <footer className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full pb-4">
          <p
            className="text-[10px] text-gray-400 leading-relaxed italic max-w-lg font-serif"
            style={playfair}
          >
            Investing involves risk, including possible loss of principal. Past
            performance does not guarantee future results. Hushh Technologies is
            an SEC registered investment advisor.
          </p>
        </footer>
      </main>

      {/* ═══ Mobile Footer Nav (hidden on desktop) ═══ */}
      <HushhTechFooter activeTab={HushhFooterTab.HOME} />
    </div>
  );
}
