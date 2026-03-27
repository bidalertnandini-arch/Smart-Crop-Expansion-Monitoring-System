import { Download, FileText, FileSpreadsheet, Map, Calendar } from 'lucide-react';

const reports = [
  { name: 'Crop Classification Report — Kharif 2025', type: 'PDF', icon: FileText, date: '2025-07-20', size: '2.4 MB' },
  { name: 'Mandal-wise Crop Distribution', type: 'Excel', icon: FileSpreadsheet, date: '2025-07-18', size: '1.1 MB' },
  { name: 'Suitability Analysis — Expansion Zones', type: 'PDF', icon: FileText, date: '2025-07-15', size: '3.8 MB' },
  { name: 'GeoJSON Crop Map — Anantapur', type: 'GeoJSON', icon: Map, date: '2025-07-22', size: '8.2 MB' },
  { name: 'Farmer Advisory Summary', type: 'PDF', icon: FileText, date: '2025-07-19', size: '1.5 MB' },
  { name: 'NFSM Progress Report Q2', type: 'Excel', icon: FileSpreadsheet, date: '2025-07-10', size: '0.8 MB' },
  { name: 'NMEO Scheme Utilization', type: 'Excel', icon: FileSpreadsheet, date: '2025-07-12', size: '0.6 MB' },
];

const DistrictReports = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display font-semibold">Reports & Downloads</h3>
        <p className="text-xs text-muted-foreground">Download crop maps, statistics, and scheme reports</p>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/60 border border-border/50">
        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">Kharif 2025</span>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {reports.map(r => (
        <div key={r.name} className="glass-card-hover p-5 group cursor-pointer">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              r.type === 'PDF' ? 'bg-destructive/10 text-destructive' :
              r.type === 'Excel' ? 'bg-primary/10 text-primary' :
              'bg-blue-500/10 text-blue-500'
            }`}>
              <r.icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{r.type}</span>
          </div>
          <h4 className="text-sm font-medium mb-1 line-clamp-2">{r.name}</h4>
          <div className="flex items-center justify-between mt-3">
            <span className="text-[10px] text-muted-foreground">{r.date} • {r.size}</span>
            <button className="w-8 h-8 rounded-lg bg-secondary/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors opacity-0 group-hover:opacity-100">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default DistrictReports;
