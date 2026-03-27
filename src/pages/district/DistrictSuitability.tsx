import { suitabilityBreakdown } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MapPin, TrendingUp } from 'lucide-react';

const chartData = suitabilityBreakdown.map(s => ({
  mandal: s.mandal.split(' ')[0],
  current: s.currentArea,
  potential: s.potentialArea,
}));

const DistrictSuitability = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm">Current vs Potential Area (hectares)</h3>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
              <XAxis dataKey="mandal" tick={{ fontSize: 11, fill: 'hsl(150 10% 45%)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(150 10% 45%)' }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="current" fill="hsl(142 60% 36%)" name="Current Area" radius={[4,4,0,0]} />
              <Bar dataKey="potential" fill="hsl(142 60% 36% / 0.3)" name="Potential Area" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm">Suitability Score Breakdown</h3>
        </div>
        <div className="space-y-3">
          {suitabilityBreakdown.slice(0, 5).map(s => (
            <div key={s.mandal} className="p-3 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{s.mandal} — {s.crop}</span>
                <span className="stat-up">{s.overall}%</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-[10px]">
                <div><span className="text-muted-foreground">Soil</span> <span className="block font-semibold">{s.soilScore}%</span></div>
                <div><span className="text-muted-foreground">Rain</span> <span className="block font-semibold">{s.rainScore}%</span></div>
                <div><span className="text-muted-foreground">Temp</span> <span className="block font-semibold">{s.tempScore}%</span></div>
                <div><span className="text-muted-foreground">Yield</span> <span className="block font-semibold">{s.yieldScore}%</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="glass-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4">Expansion Recommendations</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Mandal</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Crop</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Score</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {suitabilityBreakdown.map(s => (
              <tr key={s.mandal} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-2.5 px-3 font-medium">{s.mandal}</td>
                <td className="py-2.5 px-3">{s.crop}</td>
                <td className="py-2.5 px-3 text-right">
                  <span className={`stat-indicator ${s.overall >= 85 ? 'stat-up' : s.overall >= 80 ? 'bg-amber-100 text-amber-700' : 'bg-muted text-muted-foreground'}`}>
                    {s.overall}%
                  </span>
                </td>
                <td className="py-2.5 px-3 text-muted-foreground text-xs">{s.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default DistrictSuitability;
