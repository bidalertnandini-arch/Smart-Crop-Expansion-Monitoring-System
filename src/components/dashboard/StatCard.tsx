import { motion } from 'framer-motion';
import { Map, Target, Maximize2, CheckCircle, TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const iconMap: Record<string, LucideIcon> = {
  map: Map,
  target: Target,
  expand: Maximize2,
  check: CheckCircle,
  forecast: TrendingUp,
};

// Mock data for the sparkline
const sparkData = [
  { v: 45 }, { v: 52 }, { v: 48 }, { v: 61 }, { v: 55 }, { v: 67 }, { v: 60 }, { v: 72 }
];

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  change: number;
  icon: string;
  index: number;
}

const StatCard = ({ label, value, unit, change, icon, index }: StatCardProps) => {
  const Icon = iconMap[icon] || Map;
  const isPositive = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card-hover p-5 relative overflow-hidden group"
    >
      {/* Background Sparkline */}
      <div className="absolute bottom-0 left-0 right-0 h-12 opacity-10 group-hover:opacity-20 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData}>
            <Area 
              type="monotone" 
              dataKey="v" 
              stroke={isPositive ? '#10b981' : '#ef4444'} 
              fill={isPositive ? '#10b981' : '#ef4444'} 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {change !== 0 && (
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
            isPositive ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold font-display text-foreground tracking-tight">{value}</span>
          <span className="text-xs font-medium text-muted-foreground/80">{unit}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
