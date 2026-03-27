import { Upload, Database, FileText, HardDrive, RefreshCw, CheckCircle2, Clock } from 'lucide-react';

const datasets = [
  { name: 'Sentinel-2 Kharif 2025', type: 'Satellite Imagery', size: '12.4 GB', records: '1,240 tiles', status: 'processed', date: '2025-07-15' },
  { name: 'Planet 3m Weekly', type: 'Satellite Imagery', size: '8.7 GB', records: '890 tiles', status: 'processed', date: '2025-07-18' },
  { name: 'e-Panta Training Labels', type: 'Ground Truth', size: '45 MB', records: '12,450 parcels', status: 'processed', date: '2025-06-20' },
  { name: 'APSAC Soil Maps', type: 'Soil Data', size: '320 MB', records: '7 districts', status: 'processed', date: '2025-05-10' },
  { name: 'APSDPS Weather Data', type: 'Weather', size: '180 MB', records: '365 days', status: 'processing', date: '2025-07-22' },
  { name: 'Historical Yield Data', type: 'Yield Records', size: '92 MB', records: '5 years', status: 'processed', date: '2025-04-15' },
];

const DataManagement = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display font-semibold">Data Management</h3>
        <p className="text-xs text-muted-foreground">Upload and manage datasets for AI model training</p>
      </div>
      <div className="flex gap-2">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/60 border border-border/50 text-sm font-medium hover:bg-secondary transition-colors">
          <RefreshCw className="w-4 h-4" /> Sync Data
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
          <Upload className="w-4 h-4" /> Upload Dataset
        </button>
      </div>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { icon: Database, label: 'Total Datasets', value: '6', color: 'text-primary' },
        { icon: HardDrive, label: 'Storage Used', value: '21.8 GB', color: 'text-blue-500' },
        { icon: FileText, label: 'Total Records', value: '14.5K+', color: 'text-amber-500' },
        { icon: CheckCircle2, label: 'Processed', value: '5/6', color: 'text-emerald-500' },
      ].map(s => (
        <div key={s.label} className="glass-card p-4 text-center">
          <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
          <p className="text-xl font-bold font-display">{s.value}</p>
          <p className="text-[10px] text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </div>

    <div className="glass-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4">Registered Datasets</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Dataset</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Type</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Size</th>
              <th className="text-right py-2 px-3 text-muted-foreground font-medium">Records</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Status</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {datasets.map(d => (
              <tr key={d.name} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-2.5 px-3 font-medium">{d.name}</td>
                <td className="py-2.5 px-3 text-muted-foreground">{d.type}</td>
                <td className="py-2.5 px-3 text-right">{d.size}</td>
                <td className="py-2.5 px-3 text-right">{d.records}</td>
                <td className="py-2.5 px-3">
                  <span className={`inline-flex items-center gap-1 stat-indicator ${d.status === 'processed' ? 'stat-up' : 'bg-amber-100 text-amber-700'}`}>
                    {d.status === 'processed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {d.status}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-muted-foreground">{d.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div className="glass-card p-8 border-dashed border-2 border-border text-center">
      <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
      <h3 className="font-display font-semibold mb-1">Upload New Dataset</h3>
      <p className="text-xs text-muted-foreground mb-4">Drag & drop GeoTIFF, CSV, or GeoJSON files here</p>
      <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
        Browse Files
      </button>
    </div>
  </div>
);

export default DataManagement;
