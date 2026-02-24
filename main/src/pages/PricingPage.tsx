import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronUp, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const } })
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const tiers = [
  {
    name: 'Starter',
    monthly: 299,
    badge: 'Most Popular for New Businesses',
    features: [
      '1 Module of choice', 'Up to 1,000 AI interactions/month', 'Monthly ROI report',
      'Email support', 'Basic CRM integration', 'Knowledge base training',
    ],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Growth',
    monthly: 699,
    badge: 'Best Value',
    features: [
      '3 Modules (CustomerOS + LeadOS + SocialOS)', 'Up to 5,000 AI interactions/month',
      'Weekly performance reports', 'Priority support (24hr response)',
      'Full CRM + Shopify integration', 'Custom AI training on your brand voice',
      'Advanced analytics dashboard', 'Team member access (up to 3)',
    ],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    monthly: 0,
    badge: 'For Scaling Businesses',
    features: [
      'All 5 modules including NexusCore (beta)', 'Unlimited interactions',
      'Dedicated account manager', 'Custom integrations',
      'SLA guarantee', 'White-label option available',
      'Unlimited team members', 'Custom reporting',
    ],
    cta: 'Book a Call',
    highlight: false,
  },
];

const featureComparison = [
  { feature: 'Modules included', starter: '1', growth: '3', enterprise: 'All 5' },
  { feature: 'AI Interactions/mo', starter: '1,000', growth: '5,000', enterprise: 'Unlimited' },
  { feature: 'ROI Reports', starter: 'Monthly', growth: 'Weekly', enterprise: 'Real-time' },
  { feature: 'Support', starter: 'Email', growth: 'Priority (24hr)', enterprise: 'Dedicated AM' },
  { feature: 'CRM Integration', starter: 'Basic', growth: 'Full', enterprise: 'Custom' },
  { feature: 'Brand Voice Training', starter: '—', growth: '✓', enterprise: '✓' },
  { feature: 'Team Members', starter: '1', growth: '3', enterprise: 'Unlimited' },
  { feature: 'API Access', starter: '—', growth: '✓', enterprise: '✓' },
  { feature: 'White Label', starter: '—', growth: '—', enterprise: '✓' },
  { feature: 'SLA Guarantee', starter: '—', growth: '—', enterprise: '✓' },
  { feature: 'Custom Integrations', starter: '—', growth: '—', enterprise: '✓' },
];

const faqs = [
  { q: 'Can I switch modules?', a: 'Yes, anytime from your dashboard. Changes take effect immediately with no downtime.' },
  { q: 'What happens after the free trial?', a: "You choose a plan or we part as friends. No auto-charge. We'll send you a reminder 3 days before it ends." },
  { q: 'Do you integrate with my existing tools?', a: 'Yes. We support 40+ integrations including Shopify, HubSpot, WhatsApp, Slack, Gmail, and more. Custom integrations available on Enterprise.' },
  { q: 'How long does setup take?', a: 'Most clients are live within 48-72 hours. Our onboarding team handles everything — you just provide access to your tools.' },
  { q: 'Is my data secure?', a: 'Enterprise-grade AES-256 encryption. SOC 2 Type II compliant. We never train AI models on your client data. Ever.' },
  { q: 'Can I cancel anytime?', a: 'Absolutely. No long-term contracts. Cancel from your dashboard and your access continues until the end of your billing period.' },
];

export function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="overflow-hidden pt-24">
      {/* Hero */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeUp} custom={0} className="font-syne text-4xl md:text-6xl font-bold mb-6">
              Simple, <span className="text-gradient-cyan">Transparent</span> Pricing
            </motion.h1>
            <motion.p variants={fadeUp} custom={1} className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              Start with one module. Stack as you grow. Cancel anytime. First 14 days free on all plans.
            </motion.p>

            {/* Toggle */}
            <motion.div variants={fadeUp} custom={2} className="flex items-center justify-center gap-4">
              <span className={`text-sm ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${annual ? 'bg-[#00E5FF]' : 'bg-white/10'}`}
              >
                <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-300 ${annual ? 'translate-x-8' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm ${annual ? 'text-white' : 'text-gray-500'}`}>Annual</span>
              {annual && <span className="text-xs text-[#22C55E] bg-[#22C55E]/10 px-3 py-1 rounded-full font-medium">Save 20%</span>}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {tiers.map((tier, i) => {
              const price = tier.monthly === 0 ? 'Custom' : `$${annual ? Math.round(tier.monthly * 0.8) : tier.monthly}`;
              return (
                <motion.div key={i} variants={fadeUp} custom={i}
                  className={`rounded-2xl p-8 transition-all duration-300 relative ${
                    tier.highlight ? 'glass-card cyan-glow' : 'glass-card glass-card-hover'
                  }`}
                  style={tier.highlight ? { border: '1px solid rgba(0,229,255,0.3)' } : undefined}
                >
                  {tier.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00E5FF] text-[#080C14] text-xs font-bold rounded-full">
                      {tier.badge}
                    </div>
                  )}
                  {!tier.highlight && (
                    <span className="inline-block px-3 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/[0.06] mb-4">
                      {tier.badge}
                    </span>
                  )}
                  <h3 className="font-syne text-xl font-bold mb-2 mt-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="font-syne text-4xl font-bold">{price}</span>
                    {tier.monthly > 0 && <span className="text-gray-500 text-sm">/month</span>}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-gray-400">
                        <Check className="w-4 h-4 text-[#00E5FF] mt-0.5 flex-shrink-0" /> {f}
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
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="font-syne text-3xl font-bold text-center mb-12">Detailed Feature Comparison</h2>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left py-4 px-6 text-sm text-gray-500">Feature</th>
                    <th className="text-center py-4 px-6 text-sm text-gray-400">Starter</th>
                    <th className="text-center py-4 px-6 text-sm text-[#00E5FF] font-semibold">Growth</th>
                    <th className="text-center py-4 px-6 text-sm text-gray-400">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((row, i) => (
                    <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 text-sm text-gray-300">{row.feature}</td>
                      <td className="py-4 px-6 text-sm text-center text-gray-500">{row.starter}</td>
                      <td className="py-4 px-6 text-sm text-center text-gray-300 font-medium">{row.growth}</td>
                      <td className="py-4 px-6 text-sm text-center text-gray-500">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-syne text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden transition-all duration-300"
                style={openFaq === i ? { borderColor: 'rgba(0,229,255,0.15)' } : undefined}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-medium text-sm pr-4">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-[#00E5FF] flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />}
                </button>
                {openFaq === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="px-6 pb-6">
                    <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <Zap className="w-10 h-10 text-[#00E5FF] mx-auto mb-6" />
          <h2 className="font-syne text-3xl md:text-4xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-400 mb-8">Book a 15-minute call with our team. No pressure, no pitch — just answers.</p>
          <Link to="/dashboard" className="inline-flex items-center gap-3 px-8 py-4 bg-[#00E5FF] text-[#080C14] font-bold rounded-xl hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all duration-300">
            Book a Call
          </Link>
        </div>
      </section>
    </main>
  );
}
