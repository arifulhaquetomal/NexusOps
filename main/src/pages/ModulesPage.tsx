import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Headphones, Target, Share2, BarChart3, Hexagon, Check, ArrowRight, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const } })
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const modules = [
  {
    id: 'customer-os',
    icon: <Headphones className="w-7 h-7" />,
    title: 'CustomerOS',
    subtitle: 'AI Customer Support Infrastructure',
    accent: '#00E5FF',
    description: '24/7 intelligent customer support across every channel. Handles FAQs, order tracking, complaints, and escalations with human-like precision.',
    features: [
      'Multi-channel support (WhatsApp, web chat, email)',
      'Intelligent ticket routing & prioritization',
      'Auto-resolution for common queries',
      'Sentiment analysis & escalation triggers',
      'Monthly deflection & ROI reports',
      'Custom training on your knowledge base',
      'Multi-language support (20+ languages)',
      'Real-time customer satisfaction scoring',
    ],
    useCases: [
      { title: 'E-commerce Returns', desc: 'Automate return/exchange queries, reducing support load by 60%.' },
      { title: 'SaaS Onboarding', desc: 'Guide new users through setup with intelligent conversational support.' },
      { title: 'Order Tracking', desc: 'Instant order status updates without human intervention.' },
    ],
    stat: '67% avg ticket deflection',
    price: 'From $299/mo',
  },
  {
    id: 'lead-os',
    icon: <Target className="w-7 h-7" />,
    title: 'LeadOS',
    subtitle: 'AI Lead Generation & CRM Intelligence',
    accent: '#FFB800',
    description: 'Captures, scores, and qualifies leads before any human touchpoint. Auto-populates your CRM and sends intelligent follow-up sequences.',
    features: [
      'AI-powered lead scoring & qualification',
      'Automated follow-up email sequences',
      'CRM auto-population (HubSpot, Salesforce)',
      'Landing page lead capture widgets',
      'Weekly pipeline intelligence reports',
      'Lead source attribution tracking',
      'Behavioral intent signals',
      'Smart scheduling for demos & calls',
    ],
    useCases: [
      { title: 'SaaS Free Trial', desc: 'Score trial users and auto-nurture high-intent prospects.' },
      { title: 'Service Business', desc: 'Capture and qualify inbound leads from your website 24/7.' },
      { title: 'Agency Pipeline', desc: 'Automate outreach follow-ups and track pipeline health.' },
    ],
    stat: '3.2x lead conversion improvement',
    price: 'From $299/mo',
  },
  {
    id: 'social-os',
    icon: <Share2 className="w-7 h-7" />,
    title: 'SocialOS',
    subtitle: 'AI Social Media Operations',
    accent: '#A855F7',
    description: 'Generates on-brand content, schedules across platforms, monitors mentions, and delivers performance analytics automatically.',
    features: [
      'AI content generation (posts, captions, threads)',
      'Multi-platform scheduling (IG, X, LinkedIn, TikTok)',
      'Brand voice training & consistency',
      'DM monitoring & auto-responses',
      'Mention & sentiment tracking',
      'Monthly performance analytics',
      'Hashtag & trend research',
      'Content calendar management',
    ],
    useCases: [
      { title: 'Local Business', desc: 'Stay consistently visible without spending hours on content.' },
      { title: 'E-commerce Brand', desc: 'Auto-generate product-focused content and monitor engagement.' },
      { title: 'Personal Brand', desc: 'Maintain a professional social presence with zero effort.' },
    ],
    stat: '4.1x posting consistency',
    price: 'From $299/mo',
  },
  {
    id: 'analytics-os',
    icon: <BarChart3 className="w-7 h-7" />,
    title: 'AnalyticsOS',
    subtitle: 'AI Business Intelligence Layer',
    accent: '#22C55E',
    description: 'Pulls data from all your tools, generates plain-English reports, flags anomalies, and recommends actions based on real trends.',
    features: [
      'Cross-platform data aggregation',
      'Plain-English weekly health reports',
      'Anomaly detection & early warnings',
      'AI-generated action recommendations',
      'Revenue & growth trend analysis',
      'Customer behavior insights',
      'Competitor benchmarking (beta)',
      'Custom dashboard & KPI tracking',
    ],
    useCases: [
      { title: 'Founder Dashboard', desc: 'Get a Sunday morning report on your entire business health.' },
      { title: 'Marketing ROI', desc: 'See which channels actually drive revenue, not just clicks.' },
      { title: 'Operations Audit', desc: 'Identify bottlenecks and inefficiencies across your stack.' },
    ],
    stat: '12 hours saved per week',
    price: 'From $299/mo',
  },
  {
    id: 'nexus-core',
    icon: <Hexagon className="w-7 h-7" />,
    title: 'NexusCore',
    subtitle: 'Full Autonomous Operations Orchestration',
    accent: '#00E5FF',
    description: 'All modules unified under one orchestration layer. Agents communicate, cross-reference, and make decisions together.',
    features: [
      'Unified module orchestration',
      'Cross-module data intelligence',
      'Autonomous decision-making workflows',
      'Custom automation builder',
      'Priority-based task allocation',
      'Executive summary reports',
      'White-label available',
      'Dedicated infrastructure',
    ],
    useCases: [
      { title: 'Full Automation', desc: 'Let NexusCore run your entire back-office autonomously.' },
      { title: 'Scale Without Hiring', desc: 'Grow from 10 to 100 customers without adding headcount.' },
      { title: 'Multi-Business', desc: 'Manage operations across multiple brands from one dashboard.' },
    ],
    stat: 'The complete AI ops system',
    price: 'Custom pricing',
    badge: 'Coming 2026',
  },
];

const comparisonData = [
  { feature: 'Customer Support', nexus: '$299/mo', humans: '$3,500/mo', saas: '$200/mo + agent time' },
  { feature: 'Lead Generation', nexus: '$299/mo', humans: '$4,000/mo', saas: '$500/mo + setup' },
  { feature: 'Social Media', nexus: '$299/mo', humans: '$3,000/mo', saas: '$100/mo + your time' },
  { feature: 'Analytics', nexus: '$299/mo', humans: '$5,000/mo', saas: '$300/mo + analyst' },
  { feature: 'Setup Time', nexus: '48-72 hours', humans: '2-4 weeks', saas: '1-2 weeks' },
  { feature: 'Availability', nexus: '24/7', humans: 'Business hours', saas: 'Self-service' },
  { feature: 'ROI Reporting', nexus: 'Automatic', humans: 'Manual', saas: 'DIY' },
  { feature: 'Scales With You', nexus: '✓ Instantly', humans: '✗ Hire more', saas: '~ Limited' },
];

export function ModulesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const mod = modules[activeTab];

  return (
    <main className="overflow-hidden pt-24">
      {/* Hero */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeUp} custom={0} className="font-syne text-4xl md:text-6xl font-bold mb-6">
              Five Modules. <span className="text-gradient-cyan">One Infrastructure.</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={1} className="text-gray-400 text-lg max-w-2xl mx-auto">
              Each module is a standalone intelligent system. Deploy one or all five — they work independently and exponentially better together.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {modules.map((m, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === i
                    ? 'bg-white/10 border border-white/10 text-white'
                    : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                }`}
                style={activeTab === i ? { borderColor: `${m.accent}40`, color: m.accent } : undefined}
              >
                {m.icon}
                <span className="hidden sm:inline">{m.title}</span>
              </button>
            ))}
          </div>

          {/* Module Detail */}
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden" style={{ borderColor: `${mod.accent}15` }}>
              <div className="absolute top-0 right-0 w-80 h-80 rounded-bl-full" style={{ background: `${mod.accent}05` }} />
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${mod.accent}15`, color: mod.accent }}>
                    {mod.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="font-syne text-3xl font-bold" style={{ color: mod.accent }}>{mod.title}</h2>
                      {mod.badge && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#FFB800]/10 text-[#FFB800] border border-[#FFB800]/20">
                          {mod.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm">{mod.subtitle}</p>
                  </div>
                </div>

                <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-3xl">{mod.description}</p>

                <div className="grid lg:grid-cols-2 gap-10">
                  <div>
                    <h3 className="font-syne font-bold text-lg mb-5">Features</h3>
                    <ul className="space-y-3">
                      {mod.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-gray-400">
                          <Check className="w-4 h-4 flex-shrink-0" style={{ color: mod.accent }} /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-lg mb-5">Use Cases</h3>
                    <div className="space-y-4">
                      {mod.useCases.map((uc, i) => (
                        <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          <h4 className="font-semibold text-sm mb-1">{uc.title}</h4>
                          <p className="text-xs text-gray-500">{uc.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-4 rounded-xl border border-white/[0.06]">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4" style={{ color: mod.accent }} />
                        <span className="text-sm font-semibold" style={{ color: mod.accent }}>{mod.stat}</span>
                      </div>
                      <p className="text-sm text-gray-500">{mod.price}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex gap-4">
                  <Link to="/dashboard" className="px-8 py-3 bg-[#00E5FF] text-[#080C14] font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all text-sm">
                    Start Free Trial
                  </Link>
                  <Link to="/pricing" className="px-8 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-all text-sm">
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-4xl font-bold mb-4">
              NexusOps vs <span className="text-gradient-gold">The Alternatives</span>
            </motion.h2>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left py-4 px-6 text-sm text-gray-500 font-medium">Function</th>
                    <th className="text-center py-4 px-6 text-sm font-semibold text-[#00E5FF]">NexusOps</th>
                    <th className="text-center py-4 px-6 text-sm text-gray-500 font-medium">Hiring Humans</th>
                    <th className="text-center py-4 px-6 text-sm text-gray-500 font-medium">Individual SaaS</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 text-sm text-gray-300 font-medium">{row.feature}</td>
                      <td className="py-4 px-6 text-sm text-center text-[#00E5FF] font-medium">{row.nexus}</td>
                      <td className="py-4 px-6 text-sm text-center text-gray-500">{row.humans}</td>
                      <td className="py-4 px-6 text-sm text-center text-gray-500">{row.saas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-syne text-3xl md:text-5xl font-bold mb-6">
            Pick Your Module. <span className="text-gradient-cyan">Start Today.</span>
          </h2>
          <Link to="/dashboard" className="inline-flex items-center gap-3 px-10 py-5 bg-[#00E5FF] text-[#080C14] font-bold rounded-xl text-lg hover:shadow-[0_0_40px_rgba(0,229,255,0.3)] transition-all duration-300">
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
