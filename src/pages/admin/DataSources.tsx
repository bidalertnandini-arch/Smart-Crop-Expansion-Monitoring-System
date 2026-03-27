import { motion } from 'framer-motion';
import { Database, Cloud, Map, Download, ExternalLink, Info, Satellite } from 'lucide-react';

const DataSources = () => {
  const sources = [
    {
      name: 'Planet 3m & Sentinel-2 (Open Source Bio-physical)',
      desc: 'Planet 3m weekly imagery combined with Sentinel-2 time-series data for computing open-source bio-physical variables (NDVI, LAI) and classifying crops.',
      type: 'Satellite Imagery',
      frequency: 'Weekly/Every 5 Days',
      api: 'Copernicus & Planet APIs',
      icon: Satellite,
      status: 'Active'
    },
    {
      name: 'e-Panta (Training Labels)',
      desc: 'Ground-truth agricultural records from the Department of Agriculture serving as crucial training labels to validate classification models.',
      type: 'Ground Truth Labels',
      frequency: 'Seasonal',
      api: 'Internal Database',
      icon: Database,
      status: 'Active'
    },
    {
      name: 'APSAC (Soil Maps)',
      desc: 'High-resolution soil mapping from Andhra Pradesh Space Applications Centre (APSAC) used to assess soil suitability for crop diversification.',
      type: 'Agronomic Variables',
      frequency: 'Monthly Sync',
      api: 'apsac.ap.gov.in',
      icon: Map,
      status: 'Synced'
    },
    {
      name: 'APSDPS (Weather Data)',
      desc: 'Real-time weather data, including rainfall and temperature readings from the AP State Disaster Mitigation Society.',
      type: 'Climatic Data',
      frequency: 'Daily',
      api: 'apsdps.ap.gov.in',
      icon: Cloud,
      status: 'Active'
    },
    {
      name: 'Historical Yield Data',
      desc: 'Data on past crop yields utilized heavily by the Suitability Engine to inform expansion assessments and predictions for Millets and Pulses.',
      type: 'Statistical Yields',
      frequency: 'Annual',
      api: 'NFSM Repository',
      icon: Download,
      status: 'Synced'
    }
  ];

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border-l-4 border-l-primary">
        <div className="flex items-center gap-3 mb-2">
          <Info className="w-5 h-5 text-primary" />
          <h2 className="font-display font-bold text-xl text-foreground">Data Integration Layer</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
          The CropSense AI platform relies heavily on <strong>open-source data for bio-physical variables</strong> to drive its machine learning models. 
          By integrating Copernicus Sentinel-2 imagery (for NDVI, EVI, fAPAR) and NASA SMAP data (for soil moisture), we extract critical open-source 
          bio-physical metrics. These variables are calibrated using local APSAC cadastral boundaries and e-Panta ground-truth records, ensuring 
          highly accurate crop classification and expansion potential mapping for NFSM & NMEO initiatives.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sources.map((source, i) => (
          <motion.div 
            key={source.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <source.icon className="w-5 h-5 text-primary" />
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                source.status === 'Active' ? 'bg-primary/10 text-primary' : 'bg-info/10 text-info'
              }`}>
                {source.status}
              </span>
            </div>
            
            <h3 className="font-display font-semibold text-foreground mb-1">{source.name}</h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{source.desc}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Data Type</p>
                <p className="text-xs font-medium text-foreground mt-0.5">{source.type}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Update Freq</p>
                <p className="text-xs font-medium text-foreground mt-0.5">{source.frequency}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <code className="text-[9px] bg-secondary/80 px-2 py-1 rounded border border-border/50 text-muted-foreground truncate max-w-[180px]">
                {source.api}
              </code>
              <button className="text-[10px] text-primary font-bold flex items-center gap-1 hover:underline">
                View Specs <ExternalLink className="w-2.5 h-2.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DataSources;
