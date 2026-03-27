import { motion } from 'framer-motion';
import { mandalStats } from '@/data/mockData';
import { BarChart3 } from 'lucide-react';

const MandalTable = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card overflow-hidden"
    >
      <div className="flex items-center gap-2 p-4 border-b border-border/50">
        <BarChart3 className="w-4 h-4 text-primary" />
        <p className="section-label">Mandal-wise Area Statistics (hectares)</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Mandal</th>
              <th className="text-right py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Millets</th>
              <th className="text-right py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Pulses</th>
              <th className="text-right py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Oilseeds</th>
              <th className="text-right py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {mandalStats.map((row, i) => (
              <tr key={row.name} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                <td className="py-3 px-4 font-medium text-foreground">{row.name}</td>
                <td className="py-3 px-4 text-right text-secondary-foreground">{row.millets.toLocaleString()}</td>
                <td className="py-3 px-4 text-right text-secondary-foreground">{row.pulses.toLocaleString()}</td>
                <td className="py-3 px-4 text-right text-secondary-foreground">{row.oilseeds.toLocaleString()}</td>
                <td className="py-3 px-4 text-right">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.accuracy >= 90 ? 'bg-primary/15 text-primary' :
                    row.accuracy >= 85 ? 'bg-warning/15 text-warning' :
                    'bg-destructive/15 text-destructive'
                  }`}>
                    {row.accuracy}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default MandalTable;
