import { useAuth } from '@/contexts/AuthContext';
import StatCard from '@/components/dashboard/StatCard';
import CropMap from '@/components/dashboard/CropMap';
import CropDistributionChart from '@/components/dashboard/CropDistributionChart';
import SchemeBanner from '@/components/dashboard/SchemeBanner';
import MandalPerformanceChart from '@/components/dashboard/MandalPerformanceChart';
import { motion } from 'framer-motion';
import { Activity, BarChart3, Download, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const districtStats = [
  { label: 'District Area Mapped', value: '18,500', unit: 'hectares', change: 8.2, icon: 'map' as const },
  { label: 'Classification Accuracy', value: '89.2', unit: '%', change: 3.1, icon: 'target' as const },
  { label: 'Mandals Covered', value: '7', unit: 'of 7', change: 0, icon: 'check' as const },
  { label: 'Expansion Zones', value: '42', unit: 'parcels', change: 15.3, icon: 'expand' as const },
  { label: 'Subsidy Utilization', value: '74', unit: '%', change: 9.3, icon: 'forecast' as const },
];

const DistrictOverview = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between glass-card p-5 border-l-4 border-l-primary">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-display font-bold text-foreground">{user?.district || 'Anantapur'} District Intelligence</h2>
            <p className="text-xs text-muted-foreground">Kharif Season 2025 • Remote Sensing & Analytics</p>
          </div>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => toast.promise(new Promise(resolve => setTimeout(resolve, 1500)), {
               loading: 'Generating regional assessment report...',
               success: 'Report downloaded successfully',
               error: 'Report generation failed',
             })}
             className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-border text-xs font-bold hover:bg-secondary transition-colors cursor-pointer"
           >
             <Download className="w-3.5 h-3.5" /> Generate Report
           </button>
           <button 
             onClick={() => {
               toast.info('Initiating real-time data sync with APSAC...');
               setTimeout(() => toast.success('Data synchronized successfully'), 2000);
             }}
             className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold shadow-sm cursor-pointer hover:bg-primary/90"
           >
             <RefreshCw className="w-3.5 h-3.5" /> Sync Data
           </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {districtStats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CropMap />
        </div>
        <CropDistributionChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MandalPerformanceChart />
        </div>
        <div className="space-y-6">
          <SchemeBanner />
          <div className="glass-card p-5 h-full flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center rotate-3">
              <BarChart3 className="w-8 h-8 text-amber-600" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-foreground">Regional Target Progress</h4>
              <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">
                Aggregated performance across 7 mandals for current schemes.
              </p>
            </div>
            <div className="w-full pt-2">
               <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span>TARGET</span>
                  <span>78%</span>
               </div>
               <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '78%' }} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistrictOverview;
