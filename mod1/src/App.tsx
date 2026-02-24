import { useState, useEffect } from 'react';
import { Users, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { StatCard } from './components/StatCard';
import { fetchSheetData, Inquiry } from './services/apiService';

export function App() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await fetchSheetData();
      setInquiries(data);
    } catch (error) {
      console.error('Failed to load inquiries', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000); // Poll every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { 
      label: 'Total Clients', 
      value: new Set(inquiries.map(i => i.number)).size, 
      icon: Users, 
      color: 'bg-blue-500/20' 
    },
    { 
      label: 'Resolved', 
      value: inquiries.filter(i => i.status === 'resolved').length, 
      icon: CheckCircle, 
      color: 'bg-emerald-500/20' 
    },
    { 
      label: 'Pending', 
      value: inquiries.filter(i => i.status === 'pending').length, 
      icon: Activity, 
      color: 'bg-amber-500/20' 
    },
    { 
      label: 'Escalated', 
      value: inquiries.filter(i => i.status === 'escalated').length, 
      icon: AlertTriangle, 
      color: 'bg-rose-500/20' 
    }
  ];

  const handleSaveResponse = (id: string, response: string) => {
    setInquiries(prev => prev.map(inq => 
      inq.id === id 
        ? { ...inq, response, status: 'resolved' as const } 
        : inq
    ));
    // In a real app, you'd call an API here to update the Google Sheet.
    console.log(`Saving response for inquiry ${id}: ${response}`);
  };

  const selectedInquiry = inquiries.find(i => i.id === selectedId) || null;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Background blobs for futuristic feel */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse-slow" />
      </div>

      <Sidebar 
        inquiries={inquiries} 
        selectedId={selectedId} 
        onSelect={setSelectedId} 
        isLoading={isLoading} 
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="p-8 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <StatCard 
                key={stat.label}
                {...stat}
                index={index}
              />
            ))}
          </div>
        </header>

        <section className="flex-1 overflow-hidden">
          <ChatView 
            inquiry={selectedInquiry} 
            onSaveResponse={handleSaveResponse} 
          />
        </section>
      </main>
    </div>
  );
}

