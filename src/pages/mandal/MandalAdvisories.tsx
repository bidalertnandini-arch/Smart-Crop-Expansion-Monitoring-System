import { useState } from 'react';
import { farmerAdvisories } from '@/data/mockData';
import { Send, MessageSquare, Clock, CheckCircle2, FileEdit, X } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const statusIcons = { sent: CheckCircle2, pending: Clock, draft: FileEdit };
const statusColors = {
  sent: 'stat-up',
  pending: 'bg-amber-100 text-amber-700',
  draft: 'bg-muted text-muted-foreground',
};

const MandalAdvisories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
  <motion.div 
    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
    className="max-w-[1400px] mx-auto space-y-6"
  >
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display font-semibold">Farmer Advisories</h3>
        <p className="text-xs text-muted-foreground">Send diversification recommendations to farmers via SMS & App</p>
      </div>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer shadow-sm"
      >
        <Send className="w-4 h-4" /> New Advisory
      </button>
    </div>

    <motion.div 
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }} 
      initial="hidden" animate="show" 
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      {[
        { label: 'Total Sent', value: farmerAdvisories.filter(a => a.status === 'sent').length, icon: CheckCircle2, color: 'text-primary' },
        { label: 'Pending', value: farmerAdvisories.filter(a => a.status === 'pending').length, icon: Clock, color: 'text-amber-500' },
        { label: 'Farmers Reached', value: '590', icon: MessageSquare, color: 'text-blue-500' },
      ].map(s => (
        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} key={s.label} className="glass-card p-4 flex items-center gap-3">
          <s.icon className={`w-6 h-6 ${s.color}`} />
          <div>
            <p className="text-xl font-bold font-display">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>

    <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }} initial="hidden" animate="show" className="space-y-4">
      {farmerAdvisories.map(a => {
        const StatusIcon = statusIcons[a.status as keyof typeof statusIcons];
        return (
          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }} key={a.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-sm font-semibold">{a.titleEn}</h4>
                <p className="text-xs text-primary/80 mt-0.5">{a.titleTe}</p>
              </div>
              <span className={`inline-flex items-center gap-1 stat-indicator ${statusColors[a.status as keyof typeof statusColors]}`}>
                <StatusIcon className="w-3 h-3" /> {a.status}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                <p className="text-[10px] text-muted-foreground mb-1">English</p>
                <p className="text-xs">{a.messageEn}</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/50">
                <p className="text-[10px] text-muted-foreground mb-1">తెలుగు</p>
                <p className="text-xs">{a.messageTe}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
              <span>📍 {a.mandal} — {a.village}</span>
              <span>🌾 {a.crop}</span>
              <span>👥 {a.farmerCount} farmers</span>
              <span>📱 {a.channel}</span>
              {a.sentDate && <span>📅 {a.sentDate}</span>}
            </div>
          </motion.div>
        );
      })}
    </motion.div>

    {isModalOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-background/80 backdrop-blur-sm" 
          onClick={() => setIsModalOpen(false)}
        />
        
        {/* Modal content */}
        <div className="bg-card w-full max-w-lg rounded-xl border border-border shadow-2xl p-6 relative z-10">
          <button 
            onClick={() => setIsModalOpen(false)} 
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h2 className="text-xl font-display font-bold mb-4">Draft New Advisory</h2>
          
          <div className="space-y-4 text-left">
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Select Village/Region</label>
              <select className="w-full mt-1.5 p-2 rounded-lg bg-secondary/50 border border-border text-sm outline-none">
                <option>All Villages in Mandal</option>
                <option>Raptadu Village</option>
                <option>Guntakal Town</option>
              </select>
            </div>
            
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Target Crop Shift</label>
              <select className="w-full mt-1.5 p-2 rounded-lg bg-secondary/50 border border-border text-sm outline-none">
                <option>Rice to Millets</option>
                <option>Fallow to Oilseeds</option>
                <option>General Agronomic Alert</option>
              </select>
            </div>
            
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Advisory Message (English)</label>
              <textarea 
                rows={3} 
                className="w-full mt-1.5 p-2 rounded-lg bg-secondary/50 border border-border text-sm placeholder:text-muted-foreground/50 outline-none" 
                placeholder="Enter advisory details..." 
              ></textarea>
            </div>
            
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Auto-Translated Message (Telugu)</label>
              <textarea 
                rows={3} 
                className="w-full mt-1.5 p-2 rounded-lg bg-secondary/50 border border-border text-sm placeholder:text-muted-foreground/50 outline-none" 
                placeholder="సందేశాన్ని నమోదు చేయండి..." 
              ></textarea>
            </div>
            
            <div className="flex justify-end gap-3 mt-6 pt-2">
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { 
                  setIsModalOpen(false); 
                  toast.success('Advisory broadcasted to farmers successfully!'); 
                }} 
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Broadcast
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </motion.div>
  );
};

export default MandalAdvisories;
