import { motion } from 'framer-motion';
import { MessageSquare, Send, Bell, Languages } from 'lucide-react';
import { farmerAdvisories } from '@/data/mockData';
import { useLanguage } from '@/contexts/LanguageContext';

const AdvisoryFeed = () => {
  const { language } = useLanguage();
  const latestAdvisories = farmerAdvisories.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="glass-card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold text-sm">Dynamic Advisory Feed</h3>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded bg-primary/10 text-[10px] font-bold text-primary animate-pulse">
          LIVE UPDATES
        </div>
      </div>

      <div className="space-y-4">
        {latestAdvisories.map((advisory, i) => (
          <motion.div
            key={advisory.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + (i * 0.1) }}
            className={`p-4 rounded-xl border transition-all ${
              i === 0 ? 'bg-primary/5 border-primary/30 shadow-sm' : 'bg-card border-border/50'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{advisory.mandal}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground">{advisory.sentDate || 'Pending'}</span>
            </div>
            
            <h4 className="text-xs font-bold text-foreground mb-1 leading-tight">
              {language === 'en' ? advisory.titleEn : advisory.titleTe}
            </h4>
            
            <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 italic">
              "{language === 'en' ? advisory.messageEn : advisory.messageTe}"
            </p>

            <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2">
              <div className="flex items-center gap-1">
                <Send className="w-2.5 h-2.5 text-primary" />
                <span className="text-[9px] font-semibold text-primary uppercase">{advisory.channel} Target</span>
              </div>
              <button className="text-[10px] text-primary font-bold hover:underline">Edit Broadcast</button>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="mt-4 w-full h-10 rounded-lg border-2 border-dashed border-border hover:border-primary/50 text-[11px] font-bold text-muted-foreground hover:text-primary transition-all flex items-center justify-center gap-2">
        <MessageSquare className="w-3.5 h-3.5" />
        Draft Manual Advisory
      </button>
    </motion.div>
  );
};

export default AdvisoryFeed;
