import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Link2, CreditCard, Users, Bell, Check } from 'lucide-react';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  { id: 'integrations', label: 'Integrations', icon: <Link2 size={16} /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard size={16} /> },
  { id: 'team', label: 'Team', icon: <Users size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
];

const integrations = [
  { name: 'Shopify', emoji: '🛒', connected: true, desc: 'E-commerce platform' },
  { name: 'HubSpot', emoji: '🔶', connected: true, desc: 'CRM & Marketing' },
  { name: 'WhatsApp', emoji: '💬', connected: true, desc: 'Messaging platform' },
  { name: 'Google Analytics', emoji: '📈', connected: true, desc: 'Web analytics' },
  { name: 'Slack', emoji: '💼', connected: false, desc: 'Team communication' },
  { name: 'Gmail', emoji: '📧', connected: false, desc: 'Email service' },
  { name: 'Notion', emoji: '📝', connected: false, desc: 'Workspace' },
  { name: 'Stripe', emoji: '💳', connected: false, desc: 'Payment processing' },
  { name: 'Zapier', emoji: '⚡', connected: false, desc: 'Automation platform' },
  { name: 'Airtable', emoji: '📋', connected: false, desc: 'Database platform' },
];

const invoices = [
  { date: 'Jun 1, 2026', amount: '$699.00', status: 'Paid' },
  { date: 'May 1, 2026', amount: '$699.00', status: 'Paid' },
  { date: 'Apr 1, 2026', amount: '$699.00', status: 'Paid' },
  { date: 'Mar 1, 2026', amount: '$699.00', status: 'Paid' },
  { date: 'Feb 1, 2026', amount: '$699.00', status: 'Paid' },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="p-6 lg:p-8 max-w-[1000px]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-syne text-2xl font-bold mb-1">Settings</h1>
        <p className="text-sm text-gray-500 mb-6">Manage your account and preferences</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 overflow-x-auto border-b border-white/[0.06] pb-px">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm transition-all whitespace-nowrap border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'text-[#00E5FF] border-[#00E5FF]'
                : 'text-gray-500 border-transparent hover:text-gray-300'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Profile */}
      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-syne font-bold mb-4">Profile Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Full Name</label>
                <input type="text" defaultValue="Alex Rivera" className="w-full bg-white/5 border border-white/[0.06] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#00E5FF]/30" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Email</label>
                <input type="email" defaultValue="alex@threadline.co" className="w-full bg-white/5 border border-white/[0.06] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#00E5FF]/30" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Company</label>
                <input type="text" defaultValue="Threadline Co." className="w-full bg-white/5 border border-white/[0.06] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#00E5FF]/30" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Role</label>
                <input type="text" defaultValue="Founder & CEO" className="w-full bg-white/5 border border-white/[0.06] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#00E5FF]/30" />
              </div>
            </div>
            <button className="mt-6 px-6 py-2.5 bg-[#00E5FF] text-[#080C14] font-semibold rounded-lg text-sm hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all">
              Save Changes
            </button>
          </div>

          <div className="glass-card rounded-xl p-6">
            <h3 className="font-syne font-bold mb-4">Account Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">Plan</span><span className="text-[#00E5FF] font-medium">Growth Plan</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">Member Since</span><span>January 2026</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">Team Size</span><span>1 member (solo founder)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Account ID</span><span className="text-gray-400 font-mono text-xs">NX-2026-04892</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Integrations */}
      {activeTab === 'integrations' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="grid md:grid-cols-2 gap-4">
            {integrations.map((int, i) => (
              <div key={i} className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-white/10 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{int.emoji}</span>
                  <div>
                    <p className="text-sm font-medium">{int.name}</p>
                    <p className="text-xs text-gray-500">{int.desc}</p>
                  </div>
                </div>
                {int.connected ? (
                  <span className="flex items-center gap-1.5 text-xs text-[#22C55E]">
                    <Check size={14} /> Connected
                  </span>
                ) : (
                  <button className="text-xs px-3 py-1.5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    Connect
                  </button>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Billing */}
      {activeTab === 'billing' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-syne font-bold mb-4">Current Plan</h3>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-lg font-bold text-[#00E5FF]">Growth Plan</p>
                <p className="text-sm text-gray-500">$699/month · Billed monthly</p>
              </div>
              <button className="text-xs px-4 py-2 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                Change Plan
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500">AI Interactions</span>
                  <span>1,240 / 5,000</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#00E5FF] rounded-full" style={{ width: '24.8%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500">Team Members</span>
                  <span>1 / 3</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FFB800] rounded-full" style={{ width: '33.3%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6">
            <h3 className="font-syne font-bold mb-4">Invoice History</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left py-2 text-xs text-gray-500">Date</th>
                  <th className="text-right py-2 text-xs text-gray-500">Amount</th>
                  <th className="text-right py-2 text-xs text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv, i) => (
                  <tr key={i} className="border-b border-white/[0.03]">
                    <td className="py-3 text-sm text-gray-300">{inv.date}</td>
                    <td className="py-3 text-sm text-right">{inv.amount}</td>
                    <td className="py-3 text-xs text-right text-[#22C55E]">{inv.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Team */}
      {activeTab === 'team' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-syne font-bold">Team Members</h3>
              <button className="text-xs px-4 py-2 bg-[#00E5FF] text-[#080C14] font-semibold rounded-lg">
                Invite Member
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00E5FF]/20 to-[#FFB800]/20 flex items-center justify-center">
                    <span className="font-syne font-bold text-xs">AR</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Alex Rivera</p>
                    <p className="text-xs text-gray-500">alex@threadline.co</p>
                  </div>
                </div>
                <span className="text-xs text-[#FFB800] px-2 py-1 rounded-full bg-[#FFB800]/10">Owner</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">You can invite up to 2 more team members on the Growth plan.</p>
          </div>
        </motion.div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-syne font-bold mb-6">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { label: 'Weekly Performance Reports', desc: 'Receive a summary of all module performance every Monday', enabled: true },
                { label: 'Anomaly Alerts', desc: 'Get notified when AnalyticsOS detects unusual patterns', enabled: true },
                { label: 'Lead Notifications', desc: 'Real-time alerts for high-score leads', enabled: true },
                { label: 'Escalation Alerts', desc: 'When CustomerOS escalates a conversation to human', enabled: true },
                { label: 'Monthly ROI Report', desc: 'Detailed monthly report on cost savings and ROI', enabled: true },
                { label: 'Marketing Updates', desc: 'Product updates and feature announcements from NexusOps', enabled: false },
              ].map((pref, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
                  <div>
                    <p className="text-sm font-medium">{pref.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{pref.desc}</p>
                  </div>
                  <button
                    className={`relative w-11 h-6 rounded-full transition-colors ${pref.enabled ? 'bg-[#00E5FF]' : 'bg-white/10'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${pref.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
