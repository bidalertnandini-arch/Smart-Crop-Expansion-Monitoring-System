import { motion } from 'framer-motion';
import { Shield, ExternalLink } from 'lucide-react';

const SchemeBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="glass-card p-5 border-l-4 border-l-accent"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
          <Shield className="w-4 h-4 text-accent" />
        </div>
        <div className="flex-1">
          <h4 className="font-display font-semibold text-sm text-foreground mb-1">NFSM & NMEO Integration</h4>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            Crop mapping data automatically feeds into the National Food Security Mission and
            National Mission on Edible Oils dashboards for diversification planning and scheme monitoring across Andhra Pradesh.
          </p>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-medium">NFSM Aligned</span>
            <span className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-medium">NMEO Compatible</span>
            <span className="px-2.5 py-1 rounded-full bg-info/10 text-info text-[10px] font-medium flex items-center gap-1">
              Live Sync <ExternalLink className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SchemeBanner;
