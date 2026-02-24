import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { Inquiry } from '@/services/apiService';
import { cn } from '@/utils/cn';

interface SidebarProps {
  inquiries: Inquiry[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isLoading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ inquiries, selectedId, onSelect, isLoading }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredInquiries = inquiries.filter(i => 
    i.number.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.inquiry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-80 h-screen border-r border-white/10 bg-slate-950/50 backdrop-blur-xl flex flex-col">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          Conversations
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search inquiries..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-1">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 w-full animate-pulse bg-white/5 rounded-xl mx-2 mb-2" />
          ))
        ) : (
          <AnimatePresence>
            {filteredInquiries.map((inquiry) => (
              <motion.button
                key={inquiry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => onSelect(inquiry.id)}
                className={cn(
                  "w-full text-left p-4 rounded-xl transition-all group flex items-center justify-between",
                  selectedId === inquiry.id 
                    ? "bg-indigo-600/20 border border-indigo-500/50" 
                    : "hover:bg-white/5 border border-transparent"
                )}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      inquiry.status === 'resolved' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : 
                      inquiry.status === 'escalated' ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" : 
                      "bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    )} />
                    <span className="text-slate-200 font-medium truncate text-sm">{inquiry.number}</span>
                  </div>
                  <p className="text-slate-500 text-xs truncate">{inquiry.inquiry}</p>
                </div>
                <ChevronRight className={cn(
                  "w-4 h-4 text-slate-600 transition-transform group-hover:translate-x-1",
                  selectedId === inquiry.id ? "text-indigo-400" : ""
                )} />
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </div>

      <div className="p-4 border-t border-white/10 text-[10px] text-slate-500 uppercase tracking-widest font-semibold flex justify-between items-center">
        <span>NexusOps v1.2</span>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Sync</span>
        </div>
      </div>
    </div>
  );
};
