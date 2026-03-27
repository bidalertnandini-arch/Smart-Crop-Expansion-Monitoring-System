import { classificationMetrics, confusionMatrix } from '@/data/mockData';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Target, Activity, Brain } from 'lucide-react';

const radarData = classificationMetrics.map(c => ({
  crop: c.crop.split(' ')[0],
  precision: c.precision,
  recall: c.recall,
  f1Score: c.f1Score,
}));

const predictedKeys = ['Finger Millet', 'Pearl Millet', 'Red Gram', 'Groundnut', 'Other'];

const ModelPerformance = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="glass-card p-5 text-center">
        <Target className="w-6 h-6 text-primary mx-auto mb-2" />
        <p className="text-2xl font-bold font-display text-foreground">89.2%</p>
        <p className="text-xs text-muted-foreground">Overall Accuracy</p>
      </div>
      <div className="glass-card p-5 text-center">
        <Activity className="w-6 h-6 text-blue-500 mx-auto mb-2" />
        <p className="text-2xl font-bold font-display text-foreground">88.6%</p>
        <p className="text-xs text-muted-foreground">Macro F1-Score</p>
      </div>
      <div className="glass-card p-5 text-center">
        <Brain className="w-6 h-6 text-amber-500 mx-auto mb-2" />
        <p className="text-2xl font-bold font-display text-foreground">0.87</p>
        <p className="text-xs text-muted-foreground">Cohen's Kappa</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-5">
        <h3 className="font-display font-semibold text-sm mb-4">Confusion Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="py-2 px-2 text-left text-muted-foreground">Actual ↓ / Predicted →</th>
                {predictedKeys.map(k => (
                  <th key={k} className="py-2 px-2 text-center text-muted-foreground">{k.split(' ')[0]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {confusionMatrix.map(row => (
                <tr key={row.actual} className="border-t border-border/50">
                  <td className="py-2 px-2 font-medium">{row.actual}</td>
                  {predictedKeys.map(k => {
                    const val = row.predicted[k] || 0;
                    const isDiag = row.actual === k;
                    return (
                      <td key={k} className={`py-2 px-2 text-center font-mono ${isDiag ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground'}`}>
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-display font-semibold text-sm mb-4">Precision / Recall / F1 Radar</h3>
        <div className="h-[300px]">
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(140 15% 88%)" />
              <PolarAngleAxis dataKey="crop" tick={{ fontSize: 10, fill: 'hsl(150 10% 45%)' }} />
              <PolarRadiusAxis domain={[70, 100]} tick={{ fontSize: 9 }} />
              <Radar name="Precision" dataKey="precision" stroke="hsl(142 60% 36%)" fill="hsl(142 60% 36%)" fillOpacity={0.15} />
              <Radar name="Recall" dataKey="recall" stroke="hsl(200 70% 45%)" fill="hsl(200 70% 45%)" fillOpacity={0.15} />
              <Radar name="F1" dataKey="f1Score" stroke="hsl(38 80% 50%)" fill="hsl(38 80% 50%)" fillOpacity={0.15} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="glass-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4">Per-Crop Classification Metrics</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Crop</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Precision</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Recall</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">F1-Score</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Support</th>
            </tr>
          </thead>
          <tbody>
            {classificationMetrics.map(c => (
              <tr key={c.crop} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-2.5 px-3 font-medium">{c.crop}</td>
                <td className="py-2.5 px-3 text-right">{c.precision}%</td>
                <td className="py-2.5 px-3 text-right">{c.recall}%</td>
                <td className="py-2.5 px-3 text-right font-semibold text-primary">{c.f1Score}%</td>
                <td className="py-2.5 px-3 text-right text-muted-foreground">{c.support}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default ModelPerformance;
