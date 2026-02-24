import { motion } from 'framer-motion';
import { Target, Users, Calendar, TrendingUp, MoreVertical } from 'lucide-react';

const stats = [
  { label: 'New Leads This Week', value: '47', color: '#FFB800' },
  { label: 'Contacted', value: '32', color: '#00E5FF' },
  { label: 'Qualified', value: '18', color: '#22C55E' },
  { label: 'Demos Booked', value: '7', color: '#A855F7' },
];

const columns = [
  {
    title: 'New Lead', color: '#FFB800', count: 12,
    leads: [
      { name: 'Emily Chen', company: 'Bloom Studio', source: 'Website', score: 82 },
      { name: 'Jake Morrison', company: 'QuickShip Co.', source: 'LinkedIn', score: 76 },
      { name: 'Priya Shah', company: 'TechNova', source: 'Referral', score: 91 },
    ]
  },
  {
    title: 'Contacted', color: '#00E5FF', count: 8,
    leads: [
      { name: 'Carlos Rivera', company: 'FreshEats', source: 'Website', score: 74 },
      { name: 'Anna Schmidt', company: 'DesignHQ', source: 'Ad Campaign', score: 68 },
    ]
  },
  {
    title: 'Qualified', color: '#22C55E', count: 5,
    leads: [
      { name: 'Kenji Watanabe', company: 'NōMedia', source: 'Website', score: 88 },
      { name: 'Lisa Park', company: 'GlowKit', source: 'Referral', score: 93 },
    ]
  },
  {
    title: 'Demo Booked', color: '#A855F7', count: 3,
    leads: [
      { name: 'Michael Torres', company: 'StackLabs', source: 'LinkedIn', score: 95 },
    ]
  },
  {
    title: 'Closed', color: '#FFB800', count: 2,
    leads: [
      { name: 'Rachel Green', company: 'Luxe Living', source: 'Website', score: 97 },
    ]
  },
];

const recentLeads = [
  { name: 'Emily Chen', source: 'Website Form', score: 82, status: 'New', action: 'Send follow-up' },
  { name: 'Jake Morrison', source: 'LinkedIn DM', score: 76, status: 'New', action: 'Qualify' },
  { name: 'Priya Shah', source: 'Partner Referral', score: 91, status: 'New', action: 'Schedule demo' },
  { name: 'Carlos Rivera', source: 'Website Chat', score: 74, status: 'Contacted', action: 'Follow up' },
  { name: 'Anna Schmidt', source: 'Facebook Ad', score: 68, status: 'Contacted', action: 'Qualify' },
];

export function LeadOS() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-syne text-2xl font-bold mb-1">LeadOS</h1>
        <p className="text-sm text-gray-500 mb-6">Lead Generation & CRM Intelligence</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-5"
          >
            <p className="font-syne text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Kanban */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="mb-8 overflow-x-auto"
      >
        <div className="flex gap-4 min-w-[900px] pb-4">
          {columns.map((col, i) => (
            <div key={i} className="flex-1 min-w-[200px]">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                  <span className="text-xs font-medium text-gray-400">{col.title}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-500">{col.count}</span>
              </div>
              <div className="space-y-2">
                {col.leads.map((lead, j) => (
                  <div key={j} className="glass-card rounded-lg p-3 hover:border-white/10 transition-all cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium">{lead.name}</p>
                        <p className="text-[10px] text-gray-500">{lead.company}</p>
                      </div>
                      <MoreVertical size={14} className="text-gray-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-500">{lead.source}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        lead.score >= 90 ? 'bg-[#22C55E]/10 text-[#22C55E]' :
                        lead.score >= 75 ? 'bg-[#FFB800]/10 text-[#FFB800]' :
                        'bg-white/5 text-gray-400'
                      }`}>
                        Score: {lead.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Pipeline Summary */}
      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold mb-4">Recent Leads</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left py-3 text-xs text-gray-500 font-medium">Name</th>
                  <th className="text-left py-3 text-xs text-gray-500 font-medium">Source</th>
                  <th className="text-center py-3 text-xs text-gray-500 font-medium">Score</th>
                  <th className="text-center py-3 text-xs text-gray-500 font-medium">Status</th>
                  <th className="text-right py-3 text-xs text-gray-500 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead, i) => (
                  <tr key={i} className="border-b border-white/[0.03]">
                    <td className="py-3 text-sm text-gray-300">{lead.name}</td>
                    <td className="py-3 text-sm text-gray-500">{lead.source}</td>
                    <td className="py-3 text-sm text-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        lead.score >= 90 ? 'bg-[#22C55E]/10 text-[#22C55E]' :
                        lead.score >= 75 ? 'bg-[#FFB800]/10 text-[#FFB800]' :
                        'bg-white/5 text-gray-400'
                      }`}>{lead.score}</span>
                    </td>
                    <td className="py-3 text-xs text-center text-gray-500">{lead.status}</td>
                    <td className="py-3 text-xs text-right text-[#00E5FF] cursor-pointer hover:underline">{lead.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold mb-4">This Week's Pipeline</h3>
          <div className="space-y-4">
            {[
              { label: 'Total Leads', value: '47', icon: <Target size={16} /> },
              { label: 'Conversion Rate', value: '14.9%', icon: <TrendingUp size={16} /> },
              { label: 'Avg Lead Score', value: '78', icon: <Users size={16} /> },
              { label: 'Demos This Week', value: '7', icon: <Calendar size={16} /> },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                <div className="flex items-center gap-2 text-gray-500">
                  {item.icon}
                  <span className="text-xs">{item.label}</span>
                </div>
                <span className="text-sm font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
