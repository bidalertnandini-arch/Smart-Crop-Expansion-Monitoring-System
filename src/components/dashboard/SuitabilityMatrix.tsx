import { motion } from 'framer-motion';
import { soilSuitability } from '@/data/mockData';
import { Grid3X3 } from 'lucide-react';

const getColor = (val: number) => {
  if (val >= 85) return 'bg-primary/80 text-primary-foreground';
  if (val >= 70) return 'bg-primary/40 text-foreground';
  if (val >= 55) return 'bg-warning/30 text-foreground';
  return 'bg-secondary text-muted-foreground';
};

const SuitabilityMatrix = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Grid3X3 className="w-4 h-4 text-accent" />
        <p className="section-label">Soil–Crop Suitability Matrix</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left py-2 px-2 text-muted-foreground font-medium">Soil Type</th>
              <th className="text-center py-2 px-2 text-muted-foreground font-medium">Millets</th>
              <th className="text-center py-2 px-2 text-muted-foreground font-medium">Pulses</th>
              <th className="text-center py-2 px-2 text-muted-foreground font-medium">Oilseeds</th>
            </tr>
          </thead>
          <tbody>
            {soilSuitability.map((row) => (
              <tr key={row.soil}>
                <td className="py-2 px-2 text-secondary-foreground font-medium">{row.soil}</td>
                {[row.millets, row.pulses, row.oilseeds].map((val, i) => (
                  <td key={i} className="py-2 px-2 text-center">
                    <span className={`inline-block w-12 py-1 rounded-md text-xs font-semibold ${getColor(val)}`}>
                      {val}%
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default SuitabilityMatrix;
