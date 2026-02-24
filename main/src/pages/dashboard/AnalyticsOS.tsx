import { motion } from 'framer-motion';
import { AlertTriangle, Lightbulb, ArrowUpRight } from 'lucide-react';
import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const revenueData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  revenue: Math.floor(Math.random() * 5000 + 8000 + i * 500),
}));

const supportData = Array.from({ length: 7 }, (_, i) => ({
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  tickets: Math.floor(Math.random() * 30 + 15),
}));

const leadSourceData = [
  { name: 'Website', value: 42, color: '#00E5FF' },
  { name: 'LinkedIn', value: 24, color: '#FFB800' },
  { name: 'Referral', value: 18, color: '#22C55E' },
  { name: 'Ads', value: 16, color: '#A855F7' },
];

const anomalies = [
  { title: 'Support Volume Spike', desc: 'Ticket volume increased 47% on Wednesday. Correlates with shipping delay notifications.', severity: 'warning' },
  { title: 'Lead Quality Drop', desc: 'Average lead score dropped from 82 to 71 this week. Facebook ad campaign may need optimization.', severity: 'warning' },
  { title: 'Revenue Dip Detected', desc: 'Daily revenue is 12% below 30-day average. Consider running a promotional campaign.', severity: 'info' },
];

const recommendations = [
  { title: 'Optimize Facebook Ad Targeting', desc: 'Lead quality from Facebook dropped 15%. Consider narrowing audience to match your top-converting demographic (25-34, urban).', impact: 'High' },
  { title: 'Launch Re-engagement Email', desc: "312 leads haven't been contacted in 7+ days. A personalized follow-up could recover 15-20% of stale leads.", impact: 'Medium' },
  { title: 'Adjust Support Bot Training', desc: '"Shipping delay" queries increased 3x. Add specific shipping delay responses to reduce escalation rate.', impact: 'High' },
];

const healthReport = [
  { metric: 'Revenue', value: '$14,280', trend: 'up', change: '+8% vs last week' },
  { metric: 'Customer Satisfaction', value: '4.6/5', trend: 'up', change: '+0.2 vs last week' },
  { metric: 'Support Load', value: '156 tickets', trend: 'up', change: '+12% (monitor)' },
  { metric: 'Lead Pipeline', value: '$42,500', trend: 'up', change: '+18% vs last week' },
  { metric: 'Social Engagement', value: '4.2%', trend: 'up', change: '+0.8% vs last week' },
  { metric: 'Cost Savings (MTD)', value: '$4,280', trend: 'up', change: 'On track for $5,100' },
];

export function AnalyticsOS() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-syne text-2xl font-bold mb-1">AnalyticsOS</h1>
        <p className="text-sm text-gray-500 mb-6">Business Intelligence Layer</p>
      </motion.div>

      {/* Health Report */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card rounded-xl p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-syne font-bold">This Week's Business Health Report</h3>
            <p className="text-xs text-gray-500 mt-0.5">Auto-generated · Updated 2 hours ago</p>
          </div>
          <span className="px-3 py-1 text-xs rounded-full bg-[#22C55E]/10 text-[#22C55E] font-medium">Healthy</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {healthReport.map((item, i) => (
            <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <p className="text-xs text-gray-500 mb-1">{item.metric}</p>
              <p className="font-syne font-bold text-lg">{item.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight size={12} className="text-[#22C55E]" />
                <span className="text-[10px] text-[#22C55E]">{item.change}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Anomaly Alerts */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="mb-8 space-y-3"
      >
        <h3 className="font-syne font-bold text-sm mb-3 flex items-center gap-2">
          <AlertTriangle size={16} className="text-[#FFB800]" /> Anomaly Alerts
        </h3>
        {anomalies.map((a, i) => (
          <div key={i} className="glass-card rounded-xl p-4 border-l-2" style={{ borderLeftColor: a.severity === 'warning' ? '#FFB800' : '#00E5FF' }}>
            <h4 className="text-sm font-medium mb-1">{a.title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">{a.desc}</p>
          </div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold text-sm mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0D1420', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }} />
              <Line type="monotone" dataKey="revenue" stroke="#22C55E" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold text-sm mb-4">Support Volume</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={supportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0D1420', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }} />
              <Line type="monotone" dataKey="tickets" stroke="#00E5FF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold text-sm mb-4">Lead Sources</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={leadSourceData} cx="50%" cy="50%" outerRadius={60} innerRadius={35} dataKey="value" strokeWidth={0}>
                {leadSourceData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0D1420', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {leadSourceData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                <span className="text-[10px] text-gray-500">{d.name} {d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="font-syne font-bold mb-4 flex items-center gap-2">
          <Lightbulb size={16} className="text-[#FFB800]" /> AI Recommendations
        </h3>
        <div className="space-y-3">
          {recommendations.map((r, i) => (
            <div key={i} className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:border-white/10 transition-all">
              <div className="flex items-start justify-between mb-1">
                <h4 className="text-sm font-medium">{r.title}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  r.impact === 'High' ? 'bg-[#FFB800]/10 text-[#FFB800]' : 'bg-white/5 text-gray-500'
                }`}>
                  {r.impact} Impact
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
