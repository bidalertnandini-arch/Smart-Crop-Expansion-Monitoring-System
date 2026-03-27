import { motion } from 'framer-motion';
import { Target, ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { parcelData } from '@/data/mockData';

const ExpansionZonesPanel = () => {
  const expansionZones = parcelData.filter(p => p.expansionPotential).slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="glass-card p-5 h-full flex flex-col"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <div>
          <h3 className="font-display font-semibold text-sm">Expansion Target Zones</h3>
          <p className="text-[10px] text-muted-foreground">High potential regions for crop diversification</p>
        </div>
      </div>

      <div className="space-y-3 flex-1">
        {expansionZones.map((zone, i) => (
          <motion.div 
            key={zone.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + (i * 0.1) }}
            className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 ring-1 ring-border/50 hover:bg-secondary/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex flex-col items-center justify-center shrink-0">
              <span className="text-[9px] font-bold text-primary leading-none">ID</span>
              <span className="text-xs font-bold text-primary">{zone.id.replace('P', '')}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin className="w-2.5 h-2.5 text-muted-foreground" />
                <p className="text-[11px] font-bold text-foreground truncate">{zone.village}</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span className="text-muted-foreground">{zone.crop}</span>
                <ArrowRight className="w-2.5 h-2.5 text-muted-foreground" />
                <span className="text-primary font-bold">{zone.recommendedCrop}</span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-bold text-foreground">{zone.area} ha</p>
              <p className="text-[9px] text-muted-foreground uppercase font-semibold">Area</p>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="mt-4 w-full py-2.5 text-[11px] font-bold text-primary bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors border border-primary/20 flex items-center justify-center gap-2 group">
        Explore All Zones
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.div>
  );
};

export default ExpansionZonesPanel;
