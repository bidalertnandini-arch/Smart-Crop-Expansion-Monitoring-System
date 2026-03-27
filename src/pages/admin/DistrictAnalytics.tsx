import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { mandalStats } from '@/data/mockData';
import { TrendingUp, BarChart3 } from 'lucide-react';

const districtComparison = [
  { district: 'Anantapur', millets: 12400, pulses: 9800, oilseeds: 15600, accuracy: 89 },
  { district: 'Kurnool', millets: 9800, pulses: 11200, oilseeds: 12100, accuracy: 87 },
  { district: 'Prakasam', millets: 7600, pulses: 13400, oilseeds: 9800, accuracy: 91 },
  { district: 'Chittoor', millets: 14200, pulses: 6800, oilseeds: 7200, accuracy: 85 },
  { district: 'Kadapa', millets: 8400, pulses: 10200, oilseeds: 11600, accuracy: 88 },
];

const radarData = [
  { metric: 'Millets', Anantapur: 85, Kurnool: 72, Prakasam: 65 },
  { metric: 'Pulses', Anantapur: 68, Kurnool: 78, Prakasam: 88 },
  { metric: 'Oilseeds', Anantapur: 82, Kurnool: 75, Prakasam: 70 },
  { metric: 'Accuracy', Anantapur: 89, Kurnool: 87, Prakasam: 91 },
  { metric: 'Coverage', Anantapur: 78, Kurnool: 82, Prakasam: 75 },
];

const DistrictAnalytics = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm">District-wise Crop Area (hectares)</h3>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer>
            <BarChart data={districtComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
              <XAxis dataKey="district" tick={{ fontSize: 11, fill: 'hsl(150 10% 45%)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(150 10% 45%)' }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="millets" fill="hsl(142 60% 36%)" radius={[4,4,0,0]} name="Millets" />
              <Bar dataKey="pulses" fill="hsl(38 80% 50%)" radius={[4,4,0,0]} name="Pulses" />
              <Bar dataKey="oilseeds" fill="hsl(0 72% 51%)" radius={[4,4,0,0]} name="Oilseeds" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm">District Performance Radar</h3>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(140 15% 88%)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: 'hsl(150 10% 45%)' }} />
              <PolarRadiusAxis tick={{ fontSize: 9 }} />
              <Radar name="Anantapur" dataKey="Anantapur" stroke="hsl(142 60% 36%)" fill="hsl(142 60% 36%)" fillOpacity={0.2} />
              <Radar name="Kurnool" dataKey="Kurnool" stroke="hsl(200 70% 45%)" fill="hsl(200 70% 45%)" fillOpacity={0.2} />
              <Radar name="Prakasam" dataKey="Prakasam" stroke="hsl(38 80% 50%)" fill="hsl(38 80% 50%)" fillOpacity={0.2} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="glass-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4">Mandal-wise Performance Summary</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Mandal</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Millets (ha)</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Pulses (ha)</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Oilseeds (ha)</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {mandalStats.map(m => (
              <tr key={m.name} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-2.5 px-3 font-medium">{m.name}</td>
                <td className="py-2.5 px-3 text-right">{m.millets.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right">{m.pulses.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right">{m.oilseeds.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right">
                  <span className={`stat-indicator ${m.accuracy >= 89 ? 'stat-up' : 'bg-amber-100 text-amber-700'}`}>{m.accuracy}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default DistrictAnalytics;
