import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Eye, BarChart3, Bot, Users } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const } })
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const values = [
  { icon: <Eye className="w-6 h-6 text-[#00E5FF]" />, title: 'Radical Transparency', desc: 'We show you exactly what our systems do, how they perform, and what they cost. Monthly ROI reports are non-negotiable.' },
  { icon: <BarChart3 className="w-6 h-6 text-[#FFB800]" />, title: 'Measurable Impact', desc: 'Every feature we build ties back to one of three outcomes: time saved, cost reduced, or revenue grown. No vanity metrics.' },
  { icon: <Bot className="w-6 h-6 text-[#A855F7]" />, title: 'Automation First', desc: 'If a task can be automated without quality loss, it should be. We relentlessly pursue efficiency so our clients can focus on growth.' },
  { icon: <Users className="w-6 h-6 text-[#22C55E]" />, title: 'Human When It Matters', desc: 'AI handles the volume. Humans handle the nuance. We design systems that know the difference and escalate with context.' },
];

const team = [
  { name: 'Jordan Chen', role: 'Founder & CEO', bio: 'Former ops lead at a YC startup. Spent 5 years building systems that scale.', initials: 'JC', color: '#00E5FF' },
  { name: 'Amara Obi', role: 'CTO', bio: 'ML engineer turned builder. Previously at Stripe and Scale AI.', initials: 'AO', color: '#FFB800' },
  { name: 'Rafael Mendez', role: 'Head of Product', bio: 'Product designer obsessed with making complex systems feel simple.', initials: 'RM', color: '#A855F7' },
  { name: 'Yuki Tanaka', role: 'Head of Customer Success', bio: 'Built CX operations for three unicorn startups from zero to scale.', initials: 'YT', color: '#22C55E' },
];

export function AboutPage() {
  return (
    <main className="overflow-hidden pt-24">
      {/* Hero */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00E5FF]/[0.03] rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/5 mb-8"
            >
              <Zap className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span className="text-xs text-[#00E5FF] font-medium tracking-wide uppercase">Our Story</span>
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="font-syne text-4xl md:text-6xl font-bold mb-6 leading-tight">
              We're Building the{' '}
              <span className="text-gradient-cyan">Operating System</span>{' '}
              for Modern Business
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-gray-400 text-lg leading-relaxed">
              NexusOps was born from a simple observation: enterprise companies have entire teams for operations, analytics, and customer success. SMBs have none of that — and they compete in the same market.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-syne text-3xl md:text-4xl font-bold mb-6">The Problem We Saw</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  A solo founder running a Shopify store competes directly with brands that have 50-person operations teams. They handle their own support, write their own social posts, manage their own CRM, and try to make sense of their own data — all before lunch.
                </p>
                <p>
                  The tools exist. But hiring the people to run them doesn't scale. What scales is intelligent infrastructure — systems that learn your business, adapt to your workflows, and deliver measurable results without human overhead.
                </p>
                <p>
                  That's NexusOps. We're not building another chatbot or another analytics dashboard. We're building the operations layer that every SMB deserves but could never afford.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="glass-card rounded-3xl p-10 text-center">
                <h3 className="font-syne text-2xl md:text-3xl font-bold mb-4">Our Mission</h3>
                <p className="text-xl md:text-2xl font-syne leading-relaxed">
                  <span className="text-gradient-cyan">Replace high-cost business operations</span>{' '}
                  with modular AI infrastructure — making enterprise-grade efficiency{' '}
                  <span className="text-gradient-gold">accessible to SMBs globally.</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="font-syne text-3xl md:text-4xl font-bold text-center mb-16"
          >
            What We <span className="text-gradient-cyan">Believe</span>
          </motion.h2>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6"
          >
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-2xl p-8 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5">{v.icon}</div>
                <h3 className="font-syne text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="font-syne text-3xl md:text-4xl font-bold text-center mb-4"
          >
            The Team Behind <span className="text-gradient-cyan">NexusOps</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-gray-400 text-center mb-16 max-w-xl mx-auto"
          >
            A small, relentless team of operators, engineers, and designers building the future of business infrastructure.
          </motion.p>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((person, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}
                className="glass-card glass-card-hover rounded-2xl p-6 text-center transition-all duration-300"
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${person.color}10` }}
                >
                  <span className="font-syne text-2xl font-bold" style={{ color: person.color }}>{person.initials}</span>
                </div>
                <h3 className="font-syne font-bold text-lg">{person.name}</h3>
                <p className="text-sm text-[#00E5FF] mb-3">{person.role}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{person.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Hiring */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 md:p-16 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/[0.03] to-[#FFB800]/[0.03]" />
            <div className="relative">
              <h2 className="font-syne text-3xl md:text-4xl font-bold mb-4">We're Hiring</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                We're looking for engineers, designers, and operators who want to build the infrastructure layer for modern business.
              </p>
              <Link to="/" className="inline-flex items-center gap-3 px-8 py-4 bg-[#00E5FF] text-[#080C14] font-bold rounded-xl hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all duration-300">
                View Open Positions <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
