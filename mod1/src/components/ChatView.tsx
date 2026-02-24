import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bot, Loader2, CheckCircle2, AlertCircle, Save, Sparkles, RefreshCcw } from 'lucide-react';
import { Inquiry, generateGroqResponse } from '@/services/apiService';
import { cn } from '@/utils/cn';

interface ChatViewProps {
  inquiry: Inquiry | null;
  onSaveResponse: (id: string, response: string) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ inquiry, onSaveResponse }) => {
  const [suggestion, setSuggestion] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (inquiry && inquiry.inquiry.trim() && !inquiry.response && inquiry.status !== 'resolved') {
      handleGenerate();
    } else {
      setSuggestion('');
      setError(null);
    }
  }, [inquiry?.id]);

  const handleGenerate = async () => {
    if (!inquiry) return;
    setIsGenerating(true);
    setError(null);
    try {
      const res = await generateGroqResponse(inquiry.inquiry);
      setSuggestion(res);
    } catch (err) {
      setError('Failed to generate response. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApprove = () => {
    if (inquiry && suggestion) {
      onSaveResponse(inquiry.id, suggestion);
    }
  };

  if (!inquiry) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-500 bg-slate-950/20">
        <Bot className="w-16 h-16 mb-4 text-slate-700 animate-pulse" />
        <h3 className="text-xl font-medium">Select a conversation to begin</h3>
        <p className="text-sm mt-2 max-w-xs text-center">
          Real-time AI-powered customer service at your fingertips.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-950/20">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between backdrop-blur-sm bg-slate-900/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">{inquiry.number[0] === '+' ? inquiry.number[1] : inquiry.number[0]}</span>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg leading-tight">{inquiry.number}</h2>
            <div className="flex items-center gap-2">
              <span className={cn(
                "w-2 h-2 rounded-full",
                inquiry.status === 'resolved' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" :
                  inquiry.status === 'escalated' ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" :
                    "bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)]"
              )} />
              <span className="text-xs text-slate-400 capitalize font-medium">{inquiry.status}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {inquiry.status === 'resolved' && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              RESOLVED
            </div>
          )}
          {inquiry.status === 'escalated' && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold">
              <AlertCircle className="w-3.5 h-3.5" />
              ESCALATED
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
        {/* Customer Message */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-4 max-w-2xl"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
            <User className="w-5 h-5 text-slate-400" />
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-slate-300 leading-relaxed backdrop-blur-md shadow-xl">
            {inquiry.inquiry}
          </div>
        </motion.div>

        {/* Existing Response or AI Suggestion */}
        {(inquiry.response || suggestion || isGenerating) && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-4 max-w-2xl ml-auto flex-row-reverse"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className={cn(
              "p-5 rounded-2xl leading-relaxed backdrop-blur-md shadow-xl border",
              inquiry.response
                ? "bg-indigo-600/10 border-indigo-500/30 text-slate-200"
                : "bg-purple-600/10 border-purple-500/30 text-slate-200"
            )}>
              {isGenerating ? (
                <div className="flex items-center gap-3 text-indigo-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm font-medium italic">Groq is thinking...</span>
                </div>
              ) : inquiry.response ? (
                inquiry.response === 'ESCALATED' ? (
                  <span className="italic text-rose-400">This inquiry has been escalated to a human agent.</span>
                ) : (
                  inquiry.response
                )
              ) : (
                suggestion
              )}
            </div>
          </motion.div>
        )}

        {error && (
          <div className="flex justify-center">
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-2 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
              <button onClick={handleGenerate} className="ml-2 underline hover:text-rose-300">Retry</button>
            </div>
          </div>
        )}
      </div>

      {/* Controller Footer */}
      <AnimatePresence>
        {!inquiry.response && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="p-6 bg-slate-900/60 border-t border-white/10 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-purple-400">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">AI Suggestion</span>
              </div>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs"
              >
                <RefreshCcw className={cn("w-3 h-3", isGenerating && "animate-spin")} />
                Regenerate
              </button>
            </div>

            <div className="flex gap-4">
              <textarea
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="AI response suggestion..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors resize-none h-24"
              />
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleApprove}
                  disabled={!suggestion || isGenerating}
                  className="flex-1 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex flex-col items-center justify-center gap-1 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  <Save className="w-5 h-5" />
                  <span className="text-xs">Approve & Send</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
