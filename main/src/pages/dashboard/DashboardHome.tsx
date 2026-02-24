import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, Minus, MessageSquare, Users, Share2, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  interactions: Math.floor(Math.random() * 80 + 100 + i * 2),
}));

const kpis = [
  { label: 'Tickets Deflected This Month', value: '847', change: '+23% vs last month', trend: 'up', icon: <MessageSquare className="w-5 h-5" />, color: '#00E5FF' },
  { label: 'Leads Captured', value: '312', change: '+18% vs last month', trend: 'up', icon: <Users className="w-5 h-5" />, color: '#FFB800' },
  { label: 'Social Posts Published', value: '28', change: 'On schedule', trend: 'neutral', icon: <Share2 className="w-5 h-5" />, color: '#A855F7' },
  { label: 'Estimated Cost Saved', value: '$4,280', change: 'This month', trend: 'up', icon: <DollarSign className="w-5 h-5" />, color: '#22C55E' },
];

const activities = [
  { text: 'CustomerOS resolved 12 tickets in the last hour', time: '2 min ago', color: '#00E5FF' },
  { text: 'LeadOS captured 3 new leads from your landing page', time: '15 min ago', color: '#FFB800' },
  { text: 'SocialOS published Tuesday post to Instagram', time: '1 hour ago', color: '#A855F7' },
  { text: 'AnalyticsOS flagged: Support volume spike detected', time: '2 hours ago', color: '#22C55E' },
  { text: 'LeadOS: Follow-up sequence sent to 8 contacts', time: '3 hours ago', color: '#FFB800' },
  { text: 'CustomerOS auto-resolved order tracking query', time: '4 hours ago', color: '#00E5FF' },
];

const moduleStatus = [
  { name: 'CustomerOS', status: 'Active', detail: '1,240 / 5,000 interactions used', color: '#00E5FF', pct: 24.8 },
  { name: 'LeadOS', status: 'Active', detail: '312 leads this month', color: '#FFB800', pct: 0 },
  { name: 'SocialOS', status: 'Active', detail: 'Next post: Tomorrow 9:00 AM', color: '#A855F7', pct: 0 },
];

export function DashboardHome() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <div className="h-8 w-96 bg-white/5 rounded-lg animate-pulse" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 h-80 bg-white/5 rounded-xl animate-pulse" />
          <div className="h-80 bg-white/5 rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-syne text-2xl font-bold mb-1">{greeting()}, Alex.</h1>
        <p className="text-sm text-gray-500">Here's your operations summary · {today}</p>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-5 hover:border-white/10 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${kpi.color}10`, color: kpi.color }}>
                {kpi.icon}
              </div>
              {kpi.trend === 'up' && <ArrowUpRight className="w-4 h-4 text-[#22C55E]" />}
              {kpi.trend === 'neutral' && <Minus className="w-4 h-4 text-gray-500" />}
            </div>
            <p className="font-syne text-2xl font-bold mb-1">{kpi.value}</p>
            <p className="text-xs text-gray-500">{kpi.label}</p>
            <p className="text-xs mt-1" style={{ color: kpi.trend === 'up' ? '#22C55E' : '#9CA3AF' }}>{kpi.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-syne font-bold">AI Interactions Over Time</h3>
              <p className="text-xs text-gray-500">Last 30 days</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#00E5FF]">
              <TrendingUp className="w-4 h-4" /> +12% this month
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0D1420', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
                labelStyle={{ color: '#9CA3AF' }}
                itemStyle={{ color: '#00E5FF' }}
              />
              <Line type="monotone" dataKey="interactions" stroke="#00E5FF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color }} />
                <div>
                  <p className="text-xs text-gray-300 leading-relaxed">{a.text}</p>
                  <p className="text-[10px] text-gray-600 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Module Status */}
      <div className="grid md:grid-cols-3 gap-4">
        {moduleStatus.map((mod, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-syne font-bold text-sm" style={{ color: mod.color }}>{mod.name}</h4>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-xs text-[#22C55E]">{mod.status}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500">{mod.detail}</p>
            {mod.pct > 0 && (
              <div className="mt-3">
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${mod.pct}%`, background: mod.color }} />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
