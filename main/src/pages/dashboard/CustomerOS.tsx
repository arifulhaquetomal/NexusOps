import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Clock, TrendingDown, Zap, Bot, User, AlertTriangle } from 'lucide-react';

const stats = [
  { label: 'Active Conversations', value: '14', icon: <MessageSquare size={18} />, color: '#00E5FF' },
  { label: 'Tickets This Week', value: '156', icon: <Zap size={18} />, color: '#FFB800' },
  { label: 'Deflection Rate', value: '67%', icon: <TrendingDown size={18} />, color: '#22C55E' },
  { label: 'Avg Response Time', value: '1.2s', icon: <Clock size={18} />, color: '#A855F7' },
];

const conversations = [
  { id: 1, name: 'Maria Santos', preview: 'Where is my order #4521?', status: 'Resolved', time: '2 min ago', avatar: 'MS' },
  { id: 2, name: 'James Wilson', preview: 'I want to return these shoes...', status: 'Active', time: '5 min ago', avatar: 'JW' },
  { id: 3, name: 'Aisha Patel', preview: 'Do you ship to Canada?', status: 'Resolved', time: '12 min ago', avatar: 'AP' },
  { id: 4, name: 'Tom Bradley', preview: 'The product arrived damaged', status: 'Escalated', time: '18 min ago', avatar: 'TB' },
  { id: 5, name: 'Liu Wei', preview: 'What are your business hours?', status: 'Resolved', time: '25 min ago', avatar: 'LW' },
  { id: 6, name: 'Sarah Kim', preview: 'Can I change my delivery address?', status: 'Resolved', time: '32 min ago', avatar: 'SK' },
  { id: 7, name: 'Dev Mehta', preview: 'Discount code not working', status: 'Active', time: '45 min ago', avatar: 'DM' },
];

const selectedThread = [
  { sender: 'customer', name: 'Tom Bradley', message: "Hi, I received my order today but the product arrived damaged. The box was crushed and the item inside is broken. Order #4892.", time: '18 min ago' },
  { sender: 'ai', message: "I'm sorry to hear about the damage to your order, Tom. I can see order #4892 was delivered today. I've pulled up your order details and I'd like to help resolve this right away. Could you share a photo of the damage so we can process a replacement?", time: '18 min ago' },
  { sender: 'customer', name: 'Tom Bradley', message: "Here's a photo. This is really frustrating, I needed this for an event this weekend.", time: '16 min ago' },
  { sender: 'ai', message: "I completely understand your frustration, Tom. Based on the damage shown, I'm initiating an immediate replacement shipment with express delivery at no extra charge. You should receive it by Friday. I've also flagged this with our logistics team. Is there anything else I can help with?", time: '16 min ago' },
  { sender: 'customer', name: 'Tom Bradley', message: "Actually, I'd like to speak to a manager about this. The packaging was terrible.", time: '14 min ago' },
  { sender: 'ai', message: "Of course, Tom. I'm escalating this to our customer success team right now. They'll reach out within the next 30 minutes. I've included all the details and photos in the escalation. Your replacement is already being processed.", time: '14 min ago', escalated: true },
];

const trainingData = [
  { topic: 'Order Tracking', queries: 234, accuracy: '98%' },
  { topic: 'Returns & Exchanges', queries: 156, accuracy: '94%' },
  { topic: 'Shipping Info', queries: 189, accuracy: '97%' },
  { topic: 'Product Questions', queries: 142, accuracy: '91%' },
  { topic: 'Discount Codes', queries: 87, accuracy: '96%' },
];

export function CustomerOS() {
  const [selectedConv, setSelectedConv] = useState(3);

  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-syne text-2xl font-bold mb-1">CustomerOS</h1>
        <p className="text-sm text-gray-500 mb-6">AI Customer Support Intelligence</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: `${s.color}10`, color: s.color }}>
              {s.icon}
            </div>
            <p className="font-syne text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Inbox */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card rounded-xl overflow-hidden mb-8"
      >
        <div className="grid lg:grid-cols-[340px_1fr] min-h-[500px]">
          {/* Conversation List */}
          <div className="border-r border-white/[0.06] overflow-y-auto">
            <div className="p-4 border-b border-white/[0.06]">
              <h3 className="font-syne font-bold text-sm">Conversations</h3>
            </div>
            {conversations.map((conv, i) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConv(i)}
                className={`w-full text-left p-4 border-b border-white/[0.03] transition-colors ${
                  selectedConv === i ? 'bg-[#00E5FF]/5' : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {conv.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium truncate">{conv.name}</span>
                      <span className="text-[10px] text-gray-600 flex-shrink-0">{conv.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{conv.preview}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 ${
                    conv.status === 'Resolved' ? 'bg-[#22C55E]/10 text-[#22C55E]' :
                    conv.status === 'Escalated' ? 'bg-[#FFB800]/10 text-[#FFB800]' :
                    'bg-[#00E5FF]/10 text-[#00E5FF]'
                  }`}>
                    {conv.status}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Thread */}
          <div className="flex flex-col">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FFB800]/10 flex items-center justify-center text-xs font-bold">TB</div>
                <div>
                  <p className="text-sm font-medium">Tom Bradley</p>
                  <p className="text-[10px] text-gray-500">Order #4892 · Escalated</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-[#FFB800]">
                <AlertTriangle size={12} /> Escalated
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedThread.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.sender === 'ai' ? '' : 'flex-row-reverse'}`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    msg.sender === 'ai' ? 'bg-[#00E5FF]/10' : 'bg-white/5'
                  }`}>
                    {msg.sender === 'ai' ? <Bot size={14} className="text-[#00E5FF]" /> : <User size={14} className="text-gray-400" />}
                  </div>
                  <div className={`max-w-[80%] rounded-xl p-3 ${
                    msg.sender === 'ai'
                      ? 'bg-[#00E5FF]/5 border border-[#00E5FF]/10'
                      : 'bg-white/5 border border-white/[0.06]'
                  }`}>
                    <p className="text-xs leading-relaxed text-gray-300">{msg.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] text-gray-600">{msg.time}</span>
                      {'escalated' in msg && msg.escalated && (
                        <span className="text-[10px] text-[#FFB800] flex items-center gap-1">
                          <AlertTriangle size={10} /> Escalated to human
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Training Data */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="font-syne font-bold mb-4">Training Data Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-3 text-xs text-gray-500 font-medium">Topic</th>
                <th className="text-right py-3 text-xs text-gray-500 font-medium">Queries Handled</th>
                <th className="text-right py-3 text-xs text-gray-500 font-medium">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {trainingData.map((d, i) => (
                <tr key={i} className="border-b border-white/[0.03]">
                  <td className="py-3 text-sm text-gray-300">{d.topic}</td>
                  <td className="py-3 text-sm text-right text-gray-400">{d.queries}</td>
                  <td className="py-3 text-sm text-right text-[#22C55E] font-medium">{d.accuracy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
