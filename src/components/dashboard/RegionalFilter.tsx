import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, ChevronDown, Check, Loader2 } from 'lucide-react';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DISTRICTS = [
  'Anantapur', 'Kurnool', 'Prakasam', 'Chittoor', 'Kadapa', 'Nellore', 'Guntur'
];

const MANDALS: Record<string, string[]> = {
  'Anantapur': ['Anantapur East', 'Raptadu', 'Guntakal', 'Tadpatri'],
  'Kurnool': ['Kurnool South', 'Adoni', 'Yemmiganur', 'Nandyal'],
  'Prakasam': ['Prakasam Central', 'Markapur', 'Darsi', 'Ongole'],
  'Chittoor': ['Chittoor West', 'Madanapalle', 'Punganur', 'Tirupati'],
  'Kadapa': ['Kadapa North', 'Proddatur', 'Rajampet', 'Pulivendula'],
  'Nellore': ['Nellore Rural', 'Kavali', 'Gudur', 'Atmakur'],
  'Guntur': ['Guntur East', 'Tenali', 'Narasaraopet', 'Bapatla'],
};

interface RegionalFilterProps {
  onApply: (district: string, mandal: string) => void;
}

const RegionalFilter = ({ onApply }: RegionalFilterProps) => {
  const [district, setDistrict] = useState<string>('');
  const [mandal, setMandal] = useState<string>('');
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = () => {
    if (!district) return;
    setIsApplying(true);
    // Simulate API delay for premium feel
    setTimeout(() => {
      onApply(district, mandal || 'All Mandals');
      setIsApplying(false);
    }, 800);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4 flex flex-col md:flex-row items-end gap-4 mb-6"
    >
      <div className="flex-1 space-y-1.5 w-full">
        <label className="section-label flex items-center gap-1.5">
          <MapPin className="w-3 h-3" /> Select District
        </label>
        <Select value={district} onValueChange={(v) => { setDistrict(v); setMandal(''); }}>
          <SelectTrigger className="bg-background/50 border-border/50 h-10">
            <SelectValue placeholder="Choose a district..." />
          </SelectTrigger>
          <SelectContent>
            {DISTRICTS.map(d => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 space-y-1.5 w-full">
        <label className="section-label flex items-center gap-1.5">
          <ChevronDown className="w-3 h-3" /> Select Mandal
        </label>
        <Select value={mandal} onValueChange={setMandal} disabled={!district}>
          <SelectTrigger className="bg-background/50 border-border/50 h-10">
            <SelectValue placeholder={district ? "All Mandals" : "Select district first"} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Mandals</SelectItem>
            {district && MANDALS[district]?.map(m => (
              <SelectItem key={m} value={m}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <button
        onClick={handleApply}
        disabled={!district || isApplying}
        className={`h-10 px-6 rounded-lg font-display font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
          !district 
            ? 'bg-secondary text-muted-foreground cursor-not-allowed' 
            : 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 active:scale-95'
        }`}
      >
        {isApplying ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Search className="w-4 h-4" />
            Analyze Region
          </>
        )}
      </button>

      {district && !isApplying && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="hidden md:flex items-center gap-1.5 text-[10px] text-primary bg-primary/10 px-3 py-2 rounded-full h-10"
        >
          <Check className="w-3 h-3" />
          Ready to sync
        </motion.div>
      )}
    </motion.div>
  );
};

export default RegionalFilter;
