import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Clock, CheckCircle, FileEdit, Users, Phone, Smartphone } from 'lucide-react';
import { farmerAdvisories } from '@/data/mockData';

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  sent: { label: 'Sent', color: 'bg-primary/10 text-primary', icon: CheckCircle },
  pending: { label: 'Pending', color: 'bg-warning/10 text-warning', icon: Clock },
  draft: { label: 'Draft', color: 'bg-secondary text-muted-foreground', icon: FileEdit },
};

const channelIcon: Record<string, React.ElementType> = {
  SMS: Phone,
  'Mobile App': Smartphone,
};

const FarmerAdvisories = () => {
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = filterStatus === 'All'
    ? farmerAdvisories
    : farmerAdvisories.filter((a) => a.status === filterStatus.toLowerCase());

  const totalFarmers = farmerAdvisories.reduce((sum, a) => sum + a.farmerCount, 0);
  const sentCount = farmerAdvisories.filter((a) => a.status === 'sent').length;
  const pendingCount = farmerAdvisories.filter((a) => a.status === 'pending').length;

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Farmers Reached', value: totalFarmers.toLocaleString(), icon: Users, color: 'text-primary' },
          { label: 'Advisories Sent', value: sentCount.toString(), icon: Send, color: 'text-primary' },
          { label: 'Pending Delivery', value: pendingCount.toString(), icon: Clock, color: 'text-accent' },
          { label: 'Languages', value: '2', icon: MessageSquare, color: 'text-info', sub: 'English & Telugu' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-card-hover p-4">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="section-label">{stat.label}</p>
            <p className="text-xl font-bold font-display text-foreground mt-1">{stat.value}</p>
            {'sub' in stat && <p className="text-[10px] text-muted-foreground">{stat.sub}</p>}
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 bg-secondary/40 p-1 rounded-lg">
          <button onClick={() => setLanguage('en')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${language === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>
            English
          </button>
          <button onClick={() => setLanguage('te')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${language === 'te' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>
            తెలుగు (Telugu)
          </button>
        </div>
        <div className="flex gap-1 bg-secondary/40 p-1 rounded-lg">
          {['All', 'Sent', 'Pending', 'Draft'].map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${filterStatus === s ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Advisory cards */}
      <div className="space-y-4">
        {filtered.map((adv, i) => {
          const status = statusConfig[adv.status];
          const ChannelIcon = channelIcon[adv.channel] || Phone;
          return (
            <motion.div
              key={adv.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass-card-hover p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-display font-semibold text-foreground">
                      {language === 'en' ? adv.titleEn : adv.titleTe}
                    </h4>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${status.color}`}>
                      <status.icon className="w-3 h-3" />
                      {status.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>{adv.mandal} • {adv.village}</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" /> {adv.farmerCount} farmers
                    </span>
                    <span className="flex items-center gap-1">
                      <ChannelIcon className="w-3 h-3" /> {adv.channel}
                    </span>
                    {adv.sentDate && <span>{adv.sentDate}</span>}
                  </div>
                </div>
              </div>

              <div className="bg-secondary/40 rounded-lg p-4 border border-border/30">
                <p className="text-sm text-foreground leading-relaxed">
                  {language === 'en' ? adv.messageEn : adv.messageTe}
                </p>
              </div>

              <div className="flex items-center gap-2 mt-3">
                <span className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-medium">{adv.crop}</span>
                {adv.crop.includes('Millet') || adv.crop.includes('Gram') ? (
                  <span className="px-2 py-0.5 rounded-full bg-info/8 text-info text-[10px] font-medium">NFSM Eligible</span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-accent/8 text-accent text-[10px] font-medium">NMEO Eligible</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FarmerAdvisories;
