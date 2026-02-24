import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const engagementData = [
  { name: 'Mon', reach: 1200, engagement: 89 },
  { name: 'Tue', reach: 1800, engagement: 134 },
  { name: 'Wed', reach: 950, engagement: 67 },
  { name: 'Thu', reach: 2100, engagement: 178 },
  { name: 'Fri', reach: 1650, engagement: 123 },
  { name: 'Sat', reach: 2400, engagement: 201 },
  { name: 'Sun', reach: 1900, engagement: 156 },
];

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const calendarPosts = [
  { day: 0, platform: 'Instagram', content: 'New arrivals showcase — carousel post', status: 'Published', time: '9:00 AM' },
  { day: 1, platform: 'X / Twitter', content: 'Industry tip thread — 5 ways to optimize...', status: 'Published', time: '11:00 AM' },
  { day: 1, platform: 'LinkedIn', content: 'Behind-the-scenes team spotlight', status: 'Published', time: '2:00 PM' },
  { day: 2, platform: 'Instagram', content: 'Customer testimonial reel', status: 'Scheduled', time: '9:00 AM' },
  { day: 3, platform: 'X / Twitter', content: 'Product comparison infographic', status: 'Scheduled', time: '10:00 AM' },
  { day: 4, platform: 'Instagram', content: 'Weekend sale announcement', status: 'Draft', time: '9:00 AM' },
  { day: 4, platform: 'LinkedIn', content: 'Case study: How Client X saved 70%', status: 'Draft', time: '1:00 PM' },
  { day: 5, platform: 'Instagram', content: 'User-generated content reshare', status: 'Draft', time: '10:00 AM' },
];

const upcomingPosts = calendarPosts.filter(p => p.status !== 'Published').slice(0, 5);

const perfStats = [
  { label: 'Total Reach', value: '12.4K', change: '+18%' },
  { label: 'Engagement Rate', value: '4.2%', change: '+0.8%' },
  { label: 'Follower Growth', value: '+127', change: '+23%' },
  { label: 'Posts This Month', value: '28', change: 'On track' },
];

export function SocialOS() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-syne text-2xl font-bold mb-1">SocialOS</h1>
        <p className="text-sm text-gray-500 mb-6">Social Media Operations</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {perfStats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-5"
          >
            <p className="font-syne text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            <p className="text-xs text-[#22C55E] mt-1">{s.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Calendar + Upcoming */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold mb-4">Content Calendar — This Week</h3>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, i) => (
              <div key={i} className="text-center">
                <p className="text-[10px] text-gray-500 mb-2 font-medium">{day.slice(0, 3)}</p>
                <div className="space-y-2 min-h-[120px]">
                  {calendarPosts.filter(p => p.day === i).map((post, j) => (
                    <div key={j}
                      className={`rounded-lg p-2 text-left border transition-all hover:scale-[1.02] cursor-pointer ${
                        post.status === 'Published' ? 'bg-[#22C55E]/5 border-[#22C55E]/20' :
                        post.status === 'Scheduled' ? 'bg-[#00E5FF]/5 border-[#00E5FF]/20' :
                        'bg-white/[0.02] border-white/[0.06]'
                      }`}
                    >
                      <p className="text-[9px] font-medium mb-0.5" style={{
                        color: post.platform === 'Instagram' ? '#E1306C' :
                               post.platform === 'X / Twitter' ? '#1DA1F2' : '#0A66C2'
                      }}>
                        {post.platform}
                      </p>
                      <p className="text-[9px] text-gray-400 line-clamp-2 leading-tight">{post.content}</p>
                      <p className="text-[8px] text-gray-600 mt-1">{post.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="font-syne font-bold mb-4">Upcoming Posts</h3>
          <div className="space-y-3">
            {upcomingPosts.map((post, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-medium" style={{
                    color: post.platform === 'Instagram' ? '#E1306C' :
                           post.platform === 'X / Twitter' ? '#1DA1F2' : '#0A66C2'
                  }}>
                    {post.platform}
                  </span>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full ${
                    post.status === 'Scheduled' ? 'bg-[#00E5FF]/10 text-[#00E5FF]' : 'bg-white/5 text-gray-500'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">{post.content}</p>
                <p className="text-[10px] text-gray-600 mt-1">{weekDays[post.day]} · {post.time}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Performance Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="font-syne font-bold mb-4">Weekly Performance</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={engagementData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0D1420', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <Bar dataKey="reach" fill="#A855F7" radius={[4, 4, 0, 0]} opacity={0.7} name="Reach" />
            <Bar dataKey="engagement" fill="#00E5FF" radius={[4, 4, 0, 0]} name="Engagement" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
