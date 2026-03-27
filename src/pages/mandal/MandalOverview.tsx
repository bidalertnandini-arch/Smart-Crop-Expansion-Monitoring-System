import { useAuth } from '@/contexts/AuthContext';
import StatCard from '@/components/dashboard/StatCard';
import CropMap from '@/components/dashboard/CropMap';
import NDVIChart from '@/components/dashboard/NDVIChart';
import { parcelData } from '@/data/mockData';
import { MapPin, LayoutDashboard, Users, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const validationEntries = [
  { id: 'GV001', village: 'Raptadu', predicted: 'Finger Millet', actual: 'Finger Millet', match: true, officer: 'Smt. Lakshmi Devi' },
  { id: 'GV002', village: 'Raptadu', predicted: 'Groundnut', actual: 'Groundnut', match: true, officer: 'Smt. Lakshmi Devi' },
  { id: 'GV003', village: 'Guntakal', predicted: 'Pearl Millet', actual: 'Foxtail Millet', match: false, officer: 'Sri. Narayana' },
  { id: 'GV004', village: 'Adoni', predicted: 'Red Gram', actual: 'Red Gram', match: true, officer: 'Sri. Narayana' },
  { id: 'GV005', village: 'Madanapalle', predicted: 'Finger Millet', actual: 'Finger Millet', match: true, officer: 'Smt. Lakshmi Devi' },
];
const fieldAccuracy = ((validationEntries.filter(v => v.match).length / validationEntries.length) * 100).toFixed(0);

const mandalStatsFull = [
  { label: 'Mandal Area Mapped', value: '3,200', unit: 'hectares', change: 5.4, icon: 'map' },
  { label: 'Total Parcels Detected', value: '245', unit: 'parcels', change: 12.1, icon: 'target' },
  { label: 'Village Coverage', value: '92', unit: '%', change: 4.8, icon: 'check' },
  { label: 'Active Advisories', value: '189', unit: 'messages', change: 28.4, icon: 'forecast' },
];

const MandalOverview = () => {
  const { user } = useAuth();
  const mandalParcels = parcelData.filter(p => p.mandal === (user?.mandal || 'Raptadu'));

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 glass-card p-4">
        <MapPin className="w-5 h-5 text-primary" />
        <div className="flex flex-col">
          <p className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Current Operating Region</p>
          <p className="text-sm font-display font-semibold text-foreground">
            {user?.mandal || 'Raptadu'} Mandal • {user?.district || 'Anantapur'} District • Kharif 2025
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {mandalStatsFull.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CropMap />
        </div>
        <div className="glass-card p-5 h-full flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <LayoutDashboard className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-sm">Village Parcel Insights</h3>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto max-h-[360px] pr-2">
            {mandalParcels.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.05) }}
                className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-all cursor-pointer group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-foreground">{p.village}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary uppercase font-bold">{p.crop}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">ID: {p.id} • {p.area} ha</p>
                </div>
                <div className="text-right">
                  <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    p.confidence >= 90 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                  }`}>
                    {p.confidence}%
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-tighter">Confidence</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <NDVIChart />
        </div>
        <div className="glass-card p-4 flex flex-col h-full">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h4 className="font-display font-bold text-sm">Ground Validation Feed</h4>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{fieldAccuracy}% Field Accuracy</span>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto max-h-[280px] pr-1">
            {validationEntries.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/40 border border-border/40 text-xs"
              >
                <div>
                  <p className="font-semibold text-foreground">{v.village}</p>
                  <p className="text-muted-foreground text-[10px]">AI: {v.predicted} → Actual: <span className={v.match ? 'text-primary font-bold' : 'text-destructive font-bold'}>{v.actual}</span></p>
                  <p className="text-muted-foreground text-[10px] mt-0.5">👤 {v.officer}</p>
                </div>
                {v.match
                  ? <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  : <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />}
              </motion.div>
            ))}
          </div>
          <button
            onClick={() => toast.success('Ground validation sync initiated! Fetching RSK field reports...')}
            className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Initiate Sync
          </button>
        </div>
      </div>
    </div>
  );
};

export default MandalOverview;
