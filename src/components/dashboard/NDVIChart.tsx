import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlyNDVI } from '@/data/mockData';
import { Activity } from 'lucide-react';

const NDVIChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-primary" />
        <p className="section-label">NDVI Temporal Profile — Kharif 2025</p>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyNDVI}>
            <defs>
              <linearGradient id="gMillet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gPulse" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gOil" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
            <XAxis dataKey="month" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 1]} />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid hsl(140 15% 88%)',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'hsl(150 25% 12%)',
              }}
            />
            <Area type="monotone" dataKey="millets" stroke="#4ade80" fill="url(#gMillet)" strokeWidth={2} />
            <Area type="monotone" dataKey="pulses" stroke="#f59e0b" fill="url(#gPulse)" strokeWidth={2} />
            <Area type="monotone" dataKey="oilseeds" stroke="#ef4444" fill="url(#gOil)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3">
        {[{ name: 'Millets', color: '#4ade80' }, { name: 'Pulses', color: '#f59e0b' }, { name: 'Oilseeds', color: '#ef4444' }].map((l) => (
          <div key={l.name} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
            <span className="text-[11px] text-muted-foreground">{l.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default NDVIChart;
