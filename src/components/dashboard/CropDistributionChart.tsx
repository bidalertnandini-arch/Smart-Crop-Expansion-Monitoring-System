import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cropDistribution, CROP_COLORS } from '@/data/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

const COLORS = ['#4ade80', '#22c55e', '#f59e0b', '#d97706', '#ef4444', '#f97316'];

const CropDistributionChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-5"
    >
      <p className="section-label mb-3">Crop Distribution</p>
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={cropDistribution}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              dataKey="area"
              nameKey="name"
              stroke="hsl(0 0% 100%)"
              strokeWidth={2}
            >
              {cropDistribution.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid hsl(140 15% 88%)',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'hsl(150 25% 12%)',
              }}
              formatter={(value: number) => [`${value.toLocaleString()} ha`, 'Area']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2 mt-2">
        {cropDistribution.map((crop, i) => (
          <div key={crop.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
              <span className="text-xs text-secondary-foreground">{crop.name}</span>
            </div>
            <span className={crop.trend > 0 ? 'stat-up' : 'stat-down'}>
              {crop.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(crop.trend)}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default CropDistributionChart;
