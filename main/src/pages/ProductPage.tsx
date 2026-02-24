import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield, Lock, Server, Globe, Zap, ArrowRight, Check
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const }
  })
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const integrations = [
  'Shopify', 'WooCommerce', 'HubSpot', 'Zapier', 'WhatsApp', 'Slack',
  'Gmail', 'Notion', 'Airtable', 'Stripe', 'OpenAI', 'Google Analytics'
];

export function ProductPage() {
  return (
    <main className="overflow-hidden pt-24">
      {/* Hero */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/[0.03] rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/5 mb-8"
            >
              <Zap className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span className="text-xs text-[#00E5FF] font-medium tracking-wide uppercase">Platform Architecture</span>
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="font-syne text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              The Intelligence Layer<br />
              <span className="text-gradient-cyan">Behind Your Operations</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              NexusOps is a modular AI operations platform that deploys, manages, and iterates intelligent systems across every function of your business.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-4xl font-bold mb-4">
              How the Modules <span className="text-gradient-cyan">Connect</span>
            </motion.h2>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-12"
          >
            <svg viewBox="0 0 800 400" className="w-full" style={{ filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.05))' }}>
              {/* Center - NexusCore */}
              <circle cx="400" cy="200" r="50" fill="rgba(0,229,255,0.05)" stroke="rgba(0,229,255,0.3)" strokeWidth="2">
                <animate attributeName="r" values="48;52;48" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x="400" y="195" textAnchor="middle" fill="#00E5FF" fontSize="13" fontWeight="bold" fontFamily="Syne">NexusCore</text>
              <text x="400" y="212" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="DM Sans">Orchestrator</text>

              {/* Modules */}
              {[
                { x: 150, y: 100, name: 'CustomerOS', color: '#00E5FF', icon: '💬' },
                { x: 650, y: 100, name: 'LeadOS', color: '#FFB800', icon: '🎯' },
                { x: 150, y: 300, name: 'SocialOS', color: '#A855F7', icon: '📡' },
                { x: 650, y: 300, name: 'AnalyticsOS', color: '#22C55E', icon: '📊' },
              ].map((mod, i) => (
                <g key={i}>
                  <line x1="400" y1="200" x2={mod.x} y2={mod.y} stroke={`${mod.color}30`} strokeWidth="1" strokeDasharray="6 6">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="3s" repeatCount="indefinite" />
                  </line>
                  <circle cx={mod.x} cy={mod.y} r="40" fill={`${mod.color}08`} stroke={`${mod.color}30`} strokeWidth="1.5" />
                  <text x={mod.x} y={mod.y - 5} textAnchor="middle" fill={mod.color} fontSize="12" fontWeight="bold" fontFamily="Syne">{mod.name}</text>
                  <text x={mod.x} y={mod.y + 12} textAnchor="middle" fontSize="14">{mod.icon}</text>
                </g>
              ))}

              {/* Cross connections */}
              {[[150,100,650,100],[150,300,650,300],[150,100,150,300],[650,100,650,300]].map(([x1,y1,x2,y2], i) => (
                <line key={`cross-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              ))}

              {/* Data flow labels */}
              <text x="280" y="140" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="DM Sans">data flow</text>
              <text x="520" y="140" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="DM Sans">data flow</text>
              <text x="280" y="270" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="DM Sans">data flow</text>
              <text x="520" y="270" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="DM Sans">data flow</text>
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-4xl font-bold mb-4">Technical Specifications</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { icon: <Server className="w-6 h-6 text-[#00E5FF]" />, title: 'API-First Architecture', specs: ['RESTful & GraphQL APIs', 'Webhook support', 'Rate limit: 10,000 req/min', 'SDK for Node.js & Python'] },
              { icon: <Globe className="w-6 h-6 text-[#FFB800]" />, title: 'Integration Layer', specs: ['40+ native integrations', 'Zapier & Make compatible', 'Custom webhooks', 'OAuth 2.0 authentication'] },
              { icon: <Shield className="w-6 h-6 text-[#22C55E]" />, title: 'Uptime & Reliability', specs: ['99.99% uptime SLA', 'Multi-region deployment', 'Auto-scaling infrastructure', 'Real-time health monitoring'] },
            ].map((spec, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="glass-card glass-card-hover rounded-2xl p-8 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5">{spec.icon}</div>
                <h3 className="font-syne text-xl font-bold mb-4">{spec.title}</h3>
                <ul className="space-y-3">
                  {spec.specs.map((s, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-gray-400">
                      <Check className="w-4 h-4 text-[#00E5FF] flex-shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-syne text-3xl md:text-4xl font-bold mb-4">
              Connects With Your <span className="text-gradient-cyan">Entire Stack</span>
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {integrations.map((name, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-xl p-6 text-center transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mx-auto mb-3">
                  <span className="text-lg">
                    {['🛒','🛍️','🔶','⚡','💬','💼','📧','📝','📋','💳','🤖','📈'][i]}
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-medium">{name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Security */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E]/[0.03] to-transparent" />
            <div className="relative grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-syne text-3xl md:text-4xl font-bold mb-6">
                  Enterprise-Grade <span className="text-[#22C55E]">Security</span>
                </h2>
                <p className="text-gray-400 leading-relaxed mb-8">
                  Your data is protected by the same security standards used by Fortune 500 companies. We never train on your client data. Period.
                </p>
                <ul className="space-y-4">
                  {[
                    'SOC 2 Type II Compliant',
                    'End-to-end AES-256 encryption',
                    'GDPR & CCPA compliant',
                    'Regular penetration testing',
                    'Zero client data training policy',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <Shield className="w-4 h-4 text-[#22C55E] flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center gap-8 flex-wrap">
                {['SOC 2', 'GDPR', 'ISO 27001', 'CCPA'].map((badge, i) => (
                  <div key={i} className="w-24 h-24 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col items-center justify-center gap-2">
                    <Lock className="w-6 h-6 text-[#22C55E]" />
                    <span className="text-xs text-gray-500 font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-syne text-3xl md:text-5xl font-bold mb-6">
            Ready to See It <span className="text-gradient-cyan">In Action?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">Book a personalized demo and see how NexusOps fits your operations stack.</p>
          <Link to="/dashboard" className="inline-flex items-center gap-3 px-10 py-5 bg-[#00E5FF] text-[#080C14] font-bold rounded-xl text-lg hover:shadow-[0_0_40px_rgba(0,229,255,0.3)] transition-all duration-300">
            Request a Demo <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
