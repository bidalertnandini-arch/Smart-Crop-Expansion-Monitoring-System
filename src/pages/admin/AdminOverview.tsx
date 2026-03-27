import StatCard from '@/components/dashboard/StatCard';
import CropMap from '@/components/dashboard/CropMap';
import CropDistributionChart from '@/components/dashboard/CropDistributionChart';
import NDVIChart from '@/components/dashboard/NDVIChart';
import MandalTable from '@/components/dashboard/MandalTable';
import SuitabilityMatrix from '@/components/dashboard/SuitabilityMatrix';
import SchemeBanner from '@/components/dashboard/SchemeBanner';
import { overviewStats } from '@/data/mockData';
import MandalPerformanceChart from '@/components/dashboard/MandalPerformanceChart';
import ExpansionZonesPanel from '@/components/dashboard/ExpansionZonesPanel';
import AdvisoryFeed from '@/components/dashboard/AdvisoryFeed';
import RegionalFilter from '@/components/dashboard/RegionalFilter';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';



const AdminOverview = () => {
  const { t } = useLanguage();

  const handleApply = (district: string, mandal: string) => {
    toast.success(`${t('filter.submit')}! Analyzing ${district} — ${mandal}`, {
      description: "Crop distribution and suitability models updated for the selected region.",
    });
  };

  const translatedStats = overviewStats.map(s => ({
    ...s,
    label: t(Object.keys(overviewStats).find(k => overviewStats[k as any].label === s.label) ? `overview.${s.label.toLowerCase().replace(/ /g, '_').replace(/\(|\)/g, '')}` : s.label)
  }));
  
  // Actually, I'll manually map them for clarity and reliability
  const finalStats = [
    { ...overviewStats[0], label: t('overview.total_area') },
    { ...overviewStats[1], label: t('overview.accuracy') },
    { ...overviewStats[2], label: t('overview.zones') },
    { ...overviewStats[3], label: t('overview.forecast') },
    { ...overviewStats[4], label: t('overview.active_districts') },
  ];

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <RegionalFilter onApply={handleApply} />
      
      {/* Top Section: KPI summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {finalStats.map((stat, i) => (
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
        <ExpansionZonesPanel />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2">
           <NDVIChart />
        </div>
        <div className="lg:col-span-1">
          <SuitabilityMatrix />
          <SchemeBanner />
        </div>
        <div className="lg:col-span-1">
          <AdvisoryFeed />
        </div>
      </div>
    </div>
  );
};



export default AdminOverview;
