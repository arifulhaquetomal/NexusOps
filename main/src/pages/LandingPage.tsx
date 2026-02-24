import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Play, Headphones, Target, Share2, BarChart3, Hexagon,
  ArrowRight, Check, Star, Zap, Shield
} from 'lucide-react';

function useCountUp(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const started = useRef(false);

  useEffect(() => {
    if ((!startOnView || inView) && !started.current) {
      started.current = true;
      const startTime = Date.now();
      const step = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * end));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [inView, end, duration, startOnView]);

  return { count, ref };
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const }
  })
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

function HeroNetwork() {
  const nodes = [
    { x: 200, y: 100, label: 'CustomerOS', color: '#00E5FF' },
    { x: 380, y: 60, label: 'LeadOS', color: '#FFB800' },
    { x: 350, y: 200, label: 'SocialOS', color: '#A855F7' },
    { x: 150, y: 230, label: 'AnalyticsOS', color: '#22C55E' },
    { x: 270, y: 150, label: 'NexusCore', color: '#00E5FF' },
  ];

  const edges = [
    [0, 4], [1, 4], [2, 4], [3, 4], [0, 1], [2, 3]
  ];

  return (
    <svg viewBox="0 0 500 320" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 40px rgba(0,229,255,0.1))' }}>
      {edges.map(([a, b], i) => (
        <g key={i}>
          <line
            x1={nodes[a].x} y1={nodes[a].y}
            x2={nodes[b].x} y2={nodes[b].y}
            stroke="rgba(0,229,255,0.15)" strokeWidth="1"
          />
          <line
            x1={nodes[a].x} y1={nodes[a].y}
            x2={nodes[b].x} y2={nodes[b].y}
            stroke="rgba(0,229,255,0.4)" strokeWidth="1"
            strokeDasharray="4 8"
          >
            <animate attributeName="stroke-dashoffset" from="0" to="-24" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
          </line>
        </g>
      ))}

      {nodes.map((node, i) => (
        <g key={i}>
          <circle cx={node.x} cy={node.y} r="30" fill={`${node.color}08`} stroke={`${node.color}30`} strokeWidth="1">
            <animate attributeName="r" values="28;32;28" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={node.x} cy={node.y} r="6" fill={node.color}>
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
          <text x={node.x} y={node.y + 48} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily="DM Sans">
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function LandingPage() {
  const m1 = useCountUp(70);
  const m2 = useCountUp(67);
  const m3 = useCountUp(32);
  const m4 = useCountUp(200);
  const m5 = useCountUp(18);
  const m6 = useCountUp(24);

  const modules = [
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'CustomerOS',
      subtitle: 'AI Customer Support Infrastructure',
      description: '24/7 intelligent support across WhatsApp, web, and email. Handles FAQs, order tracking, complaints, and escalations. Delivers monthly deflection reports showing exact hours and money saved.',
      stat: 'Avg. 67% ticket deflection rate',
      accent: '#00E5FF',
      accentBg: 'rgba(0,229,255,0.08)',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'LeadOS',
      subtitle: 'AI Lead Generation & CRM Intelligence',
      description: 'Captures, scores, and qualifies leads before any human touchpoint. Auto-populates your CRM. Sends intelligent follow-up sequences. Delivers weekly pipeline reports.',
      stat: 'Avg. 3.2x lead conversion improvement',
      accent: '#FFB800',
      accentBg: 'rgba(255,184,0,0.08)',
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: 'SocialOS',
      subtitle: 'AI Social Media Operations',
      description: 'Generates on-brand content weekly. Schedules across all platforms. Monitors mentions and DMs. Responds or escalates. Monthly performance analytics delivered automatically.',
      stat: 'Avg. 4.1x posting consistency',
      accent: '#A855F7',
      accentBg: 'rgba(168,85,247,0.08)',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'AnalyticsOS',
      subtitle: 'AI Business Intelligence Layer',
      description: 'Pulls data from all your tools. Generates plain-English weekly health reports. Flags anomalies before they become problems. Recommends actions based on real trends.',
      stat: 'Avg. 12 hours saved per week',
      accent: '#22C55E',
      accentBg: 'rgba(34,197,94,0.08)',
    },
    {
      icon: <Hexagon className="w-6 h-6" />,
      title: 'NexusCore',
      subtitle: 'Full Autonomous Operations Orchestration',
      description: 'All five modules unified under one orchestration layer. Agents that communicate, cross-reference, and make decisions together. Your business runs. You focus on growth.',
      stat: 'The complete AI operations system',
      accent: '#00E5FF',
      accentBg: 'linear-gradient(135deg, rgba(0,229,255,0.08), rgba(255,184,0,0.08))',
      badge: 'Coming 2026',
      premium: true,
    },
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$299',
      period: '/month',
      badge: 'Most Popular for New Businesses',
      features: [
        '1 Module of choice (CustomerOS recommended)',
        'Up to 1,000 AI interactions/month',
        'Monthly ROI report',
        'Email support',
        'Basic CRM integration',
      ],
      cta: 'Start Free Trial',
      highlight: false,
    },
    {
      name: 'Growth',
      price: '$699',
      period: '/month',
      badge: 'Best Value',
      features: [
        '3 Modules (CustomerOS + LeadOS + SocialOS)',
        'Up to 5,000 AI interactions/month',
        'Weekly performance reports',
        'Priority support (24hr response)',
        'Full CRM + Shopify integration',
        'Custom AI training on your brand voice',
      ],
      cta: 'Start Free Trial',
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      badge: 'For Scaling Businesses',
      features: [
        'All 5 modules including NexusCore (beta)',
        'Unlimited interactions',
        'Dedicated account manager',
        'Custom integrations',
        'SLA guarantee',
        'White-label option available',
      ],
      cta: 'Book a Call',
      highlight: false,
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20">
        <div className="absolute inset-0 bg-grid-pattern animate-grid-move opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00E5FF]/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#00E5FF]/[0.02] rounded-full blur-[80px] animate-pulse-glow" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} custom={0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/5 mb-8"
              >
                <Zap className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span className="text-xs text-[#00E5FF] font-medium tracking-wide uppercase">The Future of Business Operations</span>
              </motion.div>

              <motion.h1 variants={fadeUp} custom={1}
                className="font-syne text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-bold leading-[1.05] tracking-tight mb-6"
              >
                One AI Layer.{' '}
                <span className="text-gradient-cyan">Every Operation.</span>{' '}
                Zero Overhead.
              </motion.h1>

              <motion.p variants={fadeUp} custom={2}
                className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-xl"
              >
                NexusOps replaces your customer support team, social media manager, CRM specialist, and analyst — with a single intelligent infrastructure that learns, adapts, and scales with your business.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4 mb-12">
                <Link to="/dashboard"
                  className="px-8 py-4 bg-[#00E5FF] text-[#080C14] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all duration-300 text-sm"
                >
                  Start Free Trial
                </Link>
                <button className="px-8 py-4 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-all duration-300 flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                  Watch Demo
                </button>
              </motion.div>

              <motion.div variants={fadeUp} custom={4} className="flex items-center gap-4 flex-wrap">
                <p className="text-sm text-gray-500">Trusted by 200+ businesses across 18 countries</p>
                <div className="flex gap-6 opacity-30">
                  {['Threadline', 'Vaultify', 'FormFit', 'Stackwise', 'Driftly'].map(name => (
                    <span key={name} className="text-xs font-syne font-bold text-gray-400 tracking-wider uppercase">{name}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00E5FF]/5 to-transparent rounded-3xl" />
                <div className="glass-card rounded-3xl p-8 animate-float">
                  <HeroNetwork />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl font-bold mb-4">
              Your Business Is <span className="text-gradient-gold">Bleeding</span> Talent Costs
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <Headphones className="w-6 h-6 text-[#00E5FF]" />,
                title: 'Customer Support',
                desc: '68% of queries are repetitive. You\'re paying humans to answer the same questions every day.',
                accent: '#00E5FF',
              },
              {
                icon: <Share2 className="w-6 h-6 text-[#FFB800]" />,
                title: 'Social Media',
                desc: 'Inconsistent posting costs you reach. Hiring a manager costs $3,000+/month.',
                accent: '#FFB800',
              },
              {
                icon: <BarChart3 className="w-6 h-6 text-[#22C55E]" />,
                title: 'Data & Analytics',
                desc: 'You have data everywhere. Nobody has time to read it, let alone act on it.',
                accent: '#22C55E',
              },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-2xl p-8 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${item.accent}10` }}>
                  {item.icon}
                </div>
                <h3 className="font-syne text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-12 text-lg font-syne font-semibold"
          >
            NexusOps eliminates all three. <span className="text-[#00E5FF]">Simultaneously.</span>
          </motion.p>
        </div>
      </section>

      {/* SOLUTION MODULES */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E5FF]/[0.02] to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl font-bold mb-4">
              One Platform. <span className="text-gradient-cyan">Five Intelligent Modules.</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-400 max-w-2xl mx-auto text-lg">
              Deploy one module or all five. Each works standalone. Together, they form your complete AI operations layer.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
            className="grid md:grid-cols-2 gap-6"
          >
            {modules.slice(0, 4).map((mod, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-2xl p-8 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: mod.accentBg as string, color: mod.accent }}>
                    {mod.icon}
                  </div>
                </div>
                <h3 className="font-syne text-xl font-bold mb-1" style={{ color: mod.accent }}>{mod.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{mod.subtitle}</p>
                <p className="text-gray-400 leading-relaxed text-sm mb-6">{mod.description}</p>
                <div className="flex items-center gap-2 pt-4 border-t border-white/[0.06]">
                  <Zap className="w-4 h-4" style={{ color: mod.accent }} />
                  <span className="text-sm font-medium" style={{ color: mod.accent }}>{mod.stat}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* NexusCore - full width */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            className="mt-6 glass-card rounded-2xl p-8 md:p-10 transition-all duration-300 relative overflow-hidden group"
            style={{ border: '1px solid rgba(0,229,255,0.15)' }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#00E5FF]/5 to-transparent rounded-bl-full" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#00E5FF]/10 to-[#FFB800]/10">
                    <Hexagon className="w-6 h-6 text-[#00E5FF]" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#FFB800]/10 text-[#FFB800] border border-[#FFB800]/20">
                    Coming 2026
                  </span>
                </div>
                <h3 className="font-syne text-2xl font-bold mb-1 text-gradient-cyan">{modules[4].title}</h3>
                <p className="text-sm text-gray-500 mb-4">{modules[4].subtitle}</p>
                <p className="text-gray-400 leading-relaxed text-sm max-w-xl">{modules[4].description}</p>
              </div>
              <div className="flex items-center gap-2 md:border-l md:border-white/[0.06] md:pl-8">
                <Shield className="w-5 h-5 text-[#00E5FF]" />
                <span className="text-sm font-medium text-[#00E5FF]">{modules[4].stat}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl font-bold mb-4">
              Deployed in Days. <span className="text-gradient-cyan">Not Months.</span>
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-[#00E5FF]/20 to-transparent" />

            {[
              { step: '01', title: 'Onboard', desc: 'We audit your current ops stack, identify gaps, and map your workflows in 48 hours.' },
              { step: '02', title: 'Deploy', desc: 'Your modules go live. Integrated with your existing tools — Shopify, HubSpot, WhatsApp, everything.' },
              { step: '03', title: 'Optimize', desc: 'We monitor, tune, and report. Monthly ROI reports show exactly what NexusOps is saving you.' },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="text-center relative">
                <div className="w-14 h-14 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="font-syne font-bold text-[#00E5FF] text-lg">{item.step}</span>
                </div>
                <h3 className="font-syne text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* METRICS */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent" />
            <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
              {[
                { ref: m1.ref, value: m1.count, suffix: '%', label: 'Average cost reduction' },
                { ref: m2.ref, value: m2.count, suffix: '%', label: 'Ticket deflection rate' },
                { ref: m3.ref, value: `${m3.count / 10}.${m3.count % 10}`, suffix: 'x', label: 'Lead conversion improvement' },
                { ref: m4.ref, value: m4.count, suffix: '+', label: 'Businesses automated' },
                { ref: m5.ref, value: m5.count, suffix: '', label: 'Countries served' },
                { ref: m6.ref, value: `${m6.count}/7`, suffix: '', label: 'Uptime guaranteed' },
              ].map((m, i) => (
                <div key={i} ref={m.ref} className="text-center">
                  <div className="font-syne text-3xl md:text-4xl font-bold text-[#00E5FF] mb-2">
                    {m.value}{m.suffix}
                  </div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl font-bold mb-4">
              What Our Clients Say
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                quote: 'NexusOps replaced our entire support team overhead. We went from 200 daily tickets to 60 human-handled ones. ROI in 3 weeks.',
                name: 'Sarah K.',
                role: 'Founder, Threadline',
                type: 'E-commerce',
              },
              {
                quote: 'The LeadOS module alone 3x\'d our qualified pipeline. Our sales team only talks to people who are actually ready to buy.',
                name: 'Marcus T.',
                role: 'CEO, Vaultify',
                type: 'SaaS',
              },
              {
                quote: 'I run a 12-person gym. NexusOps handles my DMs, follows up on leads, posts my content, and sends me a Sunday report. It\'s like having a full marketing team for $400/month.',
                name: 'Priya M.',
                role: 'Owner, FormFit Studios',
                type: 'Local Business',
              },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-2xl p-8 transition-all duration-300"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-8 text-sm">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5FF]/20 to-[#FFB800]/20 flex items-center justify-center">
                    <span className="font-syne font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role} · {t.type}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRICING */}
      <section className="relative py-24 lg:py-32" id="pricing">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E5FF]/[0.02] to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-400 text-lg">
              Start with one module. Stack as you grow. Cancel anytime.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {pricingTiers.map((tier, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className={`rounded-2xl p-8 transition-all duration-300 relative ${
                  tier.highlight
                    ? 'glass-card border-[#00E5FF]/30 cyan-glow'
                    : 'glass-card glass-card-hover'
                }`}
                style={tier.highlight ? { border: '1px solid rgba(0,229,255,0.3)' } : undefined}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00E5FF] text-[#080C14] text-xs font-bold rounded-full">
                    {tier.badge}
                  </div>
                )}
                {!tier.highlight && tier.badge && (
                  <span className="inline-block px-3 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/[0.06] mb-4">
                    {tier.badge}
                  </span>
                )}
                <h3 className="font-syne text-xl font-bold mb-2 mt-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-syne text-4xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-gray-500 text-sm">{tier.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-400">
                      <Check className="w-4 h-4 text-[#00E5FF] mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/dashboard"
                  className={`block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    tier.highlight
                      ? 'bg-[#00E5FF] text-[#080C14] hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]'
                      : 'border border-white/10 text-white hover:bg-white/5'
                  }`}
                >
                  {tier.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00E5FF]/[0.03] via-[#00E5FF]/[0.06] to-[#00E5FF]/[0.03]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/[0.04] rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
              Stop Paying For Problems{' '}
              <span className="text-gradient-cyan">AI Can Solve.</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Join 200+ businesses running on NexusOps infrastructure. First 14 days free. No credit card required.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/dashboard"
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#00E5FF] text-[#080C14] font-bold rounded-xl text-lg hover:shadow-[0_0_40px_rgba(0,229,255,0.3)] transition-all duration-300"
              >
                Automate My Operations
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
