import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MapPin, TrendingUp, Droplets, Thermometer, Wheat, FlaskConical } from 'lucide-react';
import { suitabilityBreakdown, suitabilityZones, CROP_COLORS } from '@/data/mockData';

const SuitabilityAnalysis = () => {
  const [selectedCrop, setSelectedCrop] = useState('All');
  const crops = ['All', 'Finger Millet', 'Pearl Millet', 'Red Gram', 'Black Gram', 'Groundnut', 'Sunflower', 'Green Gram'];

  const filtered = selectedCrop === 'All'
    ? suitabilityBreakdown
    : suitabilityBreakdown.filter((s) => s.crop === selectedCrop);

  const expansionData = suitabilityBreakdown.map((s) => ({
    mandal: s.mandal.split(' ')[0],
    current: s.currentArea,
    potential: s.potentialArea,
    gap: s.potentialArea - s.currentArea,
  }));

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Expansion Zones', value: '142', icon: MapPin, color: 'text-primary', sub: 'parcels identified' },
          { label: 'Avg. Suitability', value: '83.0%', icon: FlaskConical, color: 'text-primary', sub: 'weighted score' },
          { label: 'Potential Area', value: '15,900', icon: TrendingUp, color: 'text-accent', sub: 'hectares expandable' },
          { label: 'Soil Types Mapped', value: '5', icon: Droplets, color: 'text-info', sub: 'across 7 mandals' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-card-hover p-4">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="section-label">{stat.label}</p>
            <p className="text-xl font-bold font-display text-foreground mt-1">{stat.value}</p>
            <p className="text-[10px] text-muted-foreground">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-1.5 bg-secondary/40 p-1.5 rounded-lg w-fit">
        {crops.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCrop(c)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              selectedCrop === c ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {c}
          </button>
        ))}
      </motion.div>

      {/* Expansion chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
        <h3 className="font-display font-semibold text-sm text-foreground mb-4">Current vs. Potential Area (hectares)</h3>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={expansionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
              <XAxis dataKey="mandal" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="current" fill="#60a5fa" name="Current Area" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="potential" fill="#4ade80" name="Potential Area" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Suitability detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((zone, i) => (
          <motion.div
            key={zone.mandal}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="glass-card-hover p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-display font-semibold text-foreground">{zone.mandal}</h4>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CROP_COLORS[zone.crop] || '#4ade80' }} />
                  {zone.crop}
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                zone.overall >= 85 ? 'bg-primary/10 text-primary' : zone.overall >= 75 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'
              }`}>
                {zone.overall}%
              </span>
            </div>

            {/* Score breakdown bars */}
            <div className="space-y-2 mb-3">
              {[
                { label: 'Soil', value: zone.soilScore, icon: FlaskConical, weight: '0.3' },
                { label: 'Rainfall', value: zone.rainScore, icon: Droplets, weight: '0.3' },
                { label: 'Temperature', value: zone.tempScore, icon: Thermometer, weight: '0.2' },
                { label: 'Hist. Yield', value: zone.yieldScore, icon: Wheat, weight: '0.2' },
              ].map((factor) => (
                <div key={factor.label} className="flex items-center gap-2">
                  <factor.icon className="w-3 h-3 text-muted-foreground shrink-0" />
                  <span className="text-[10px] text-muted-foreground w-16 shrink-0">{factor.label} (×{factor.weight})</span>
                  <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${factor.value}%`,
                        backgroundColor: factor.value >= 85 ? '#4ade80' : factor.value >= 70 ? '#f59e0b' : '#ef4444',
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-foreground w-8 text-right">{factor.value}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground italic border-t border-border/30 pt-2">
              💡 {zone.recommendation}
            </p>
            <div className="flex gap-3 mt-2">
              <span className="text-[10px] text-muted-foreground">Current: <strong className="text-foreground">{zone.currentArea} ha</strong></span>
              <span className="text-[10px] text-muted-foreground">Potential: <strong className="text-primary">{zone.potentialArea} ha</strong></span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SuitabilityAnalysis;
