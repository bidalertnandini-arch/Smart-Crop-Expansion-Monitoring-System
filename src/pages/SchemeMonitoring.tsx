import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Shield, Target, Wallet, Users, TrendingUp } from 'lucide-react';
import { schemeData, quarterlyProgress } from '@/data/mockData';

const SchemeMonitoring = () => {
  const [activeScheme, setActiveScheme] = useState<'nfsm' | 'nmeo'>('nfsm');
  const scheme = schemeData[activeScheme];
  const utilizationRate = ((scheme.totalUtilized / scheme.totalBudget) * 100).toFixed(1);

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Scheme selector */}
      <div className="flex gap-2">
        {[
          { key: 'nfsm' as const, label: 'NFSM', desc: 'Food Security Mission' },
          { key: 'nmeo' as const, label: 'NMEO', desc: 'Edible Oils Mission' },
        ].map((s) => (
          <button
            key={s.key}
            onClick={() => setActiveScheme(s.key)}
            className={`flex-1 max-w-[280px] p-4 rounded-xl border transition-all text-left ${
              activeScheme === s.key
                ? 'bg-primary/5 border-primary/30 shadow-sm'
                : 'bg-card border-border/50 hover:border-border'
            }`}
          >
            <div className="flex items-center gap-2">
              <Shield className={`w-4 h-4 ${activeScheme === s.key ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`font-display font-semibold text-sm ${activeScheme === s.key ? 'text-primary' : 'text-foreground'}`}>{s.label}</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">{s.desc}</p>
          </button>
        ))}
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Budget', value: `₹${scheme.totalBudget}L`, icon: Wallet, color: 'text-primary' },
          { label: 'Budget Utilized', value: `₹${scheme.totalUtilized}L`, icon: TrendingUp, color: 'text-primary', sub: `${utilizationRate}% utilization` },
          { label: 'Beneficiaries', value: scheme.totalBeneficiaries.toLocaleString(), icon: Users, color: 'text-accent' },
          { label: 'Crops Covered', value: scheme.targets.length.toString(), icon: Target, color: 'text-info' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass-card-hover p-4">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="section-label">{stat.label}</p>
            <p className="text-xl font-bold font-display text-foreground mt-1">{stat.value}</p>
            {'sub' in stat && <p className="text-[10px] text-muted-foreground">{stat.sub}</p>}
          </motion.div>
        ))}
      </div>

      {/* Target vs Achieved */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm text-foreground mb-4">Area: Target vs Achieved (hectares)</h3>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scheme.targets}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
                <XAxis dataKey="crop" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 10 }} />
                <YAxis tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="targetArea" fill="#60a5fa" name="Target" radius={[4, 4, 0, 0]} barSize={16} />
                <Bar dataKey="achievedArea" fill="#4ade80" name="Achieved" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm text-foreground mb-4">Quarterly Progress</h3>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={quarterlyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
                <XAxis dataKey="quarter" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'hsl(150 10% 45%)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey={activeScheme === 'nfsm' ? 'nfsmArea' : 'nmeoArea'} stroke="#4ade80" strokeWidth={2.5} dot={{ r: 4, fill: '#4ade80' }} name="Area (ha)" />
                <Line type="monotone" dataKey={activeScheme === 'nfsm' ? 'nfsmBudget' : 'nmeoBudget'} stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: '#f59e0b' }} name="Budget (₹L)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Detailed table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border/50">
          <h3 className="font-display font-semibold text-sm text-foreground">{scheme.name} — Crop-wise Progress</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">{scheme.year}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                {['Crop', 'Target Area', 'Achieved Area', '% Area', 'Target Prod.', 'Achieved Prod.', '% Prod.', 'Budget (₹L)', 'Utilized (₹L)', '% Budget'].map((h) => (
                  <th key={h} className="text-left py-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scheme.targets.map((t) => {
                const areaPct = ((t.achievedArea / t.targetArea) * 100).toFixed(0);
                const prodPct = ((t.achievedProduction / t.targetProduction) * 100).toFixed(0);
                const budgetPct = ((t.utilized / t.budget) * 100).toFixed(0);
                return (
                  <tr key={t.crop} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                    <td className="py-2.5 px-3 font-medium text-foreground">{t.crop}</td>
                    <td className="py-2.5 px-3 text-secondary-foreground">{t.targetArea.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-secondary-foreground">{t.achievedArea.toLocaleString()}</td>
                    <td className="py-2.5 px-3">
                      <ProgressBadge value={Number(areaPct)} />
                    </td>
                    <td className="py-2.5 px-3 text-secondary-foreground">{t.targetProduction.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-secondary-foreground">{t.achievedProduction.toLocaleString()}</td>
                    <td className="py-2.5 px-3">
                      <ProgressBadge value={Number(prodPct)} />
                    </td>
                    <td className="py-2.5 px-3 text-secondary-foreground">₹{t.budget}</td>
                    <td className="py-2.5 px-3 text-secondary-foreground">₹{t.utilized}</td>
                    <td className="py-2.5 px-3">
                      <ProgressBadge value={Number(budgetPct)} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

const ProgressBadge = ({ value }: { value: number }) => (
  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
    value >= 80 ? 'bg-primary/10 text-primary' : value >= 60 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'
  }`}>
    {value}%
  </span>
);

export default SchemeMonitoring;
