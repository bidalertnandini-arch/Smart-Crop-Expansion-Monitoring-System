import { CheckCircle2, XCircle, AlertTriangle, Camera, MapPin } from 'lucide-react';

const validationEntries = [
  { id: 'GV001', parcel: 'P001', village: 'Raptadu', predictedCrop: 'Finger Millet', actualCrop: 'Finger Millet', match: true, date: '2025-07-18', officer: 'Smt. Lakshmi Devi', notes: 'Healthy crop, mid-season stage' },
  { id: 'GV002', parcel: 'P002', village: 'Raptadu', predictedCrop: 'Groundnut', actualCrop: 'Groundnut', match: true, date: '2025-07-18', officer: 'Smt. Lakshmi Devi', notes: 'Good germination observed' },
  { id: 'GV003', parcel: 'P003', village: 'Guntakal', predictedCrop: 'Pearl Millet', actualCrop: 'Foxtail Millet', match: false, date: '2025-07-19', officer: 'Sri. Narayana', notes: 'Misclassified — similar spectral signature' },
  { id: 'GV004', parcel: 'P004', village: 'Adoni', predictedCrop: 'Red Gram', actualCrop: 'Red Gram', match: true, date: '2025-07-20', officer: 'Sri. Narayana', notes: 'Early vegetative stage' },
  { id: 'GV005', parcel: 'P008', village: 'Madanapalle', predictedCrop: 'Finger Millet', actualCrop: 'Finger Millet', match: true, date: '2025-07-21', officer: 'Smt. Lakshmi Devi', notes: 'Confirmed with GPS photo' },
];

const accuracy = ((validationEntries.filter(v => v.match).length / validationEntries.length) * 100).toFixed(1);

const GroundValidation = () => (
  <div className="max-w-[1400px] mx-auto space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display font-semibold">Ground Truth Validation</h3>
        <p className="text-xs text-muted-foreground">Validate AI predictions with field surveys</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
        <Camera className="w-4 h-4" /> New Entry
      </button>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="glass-card p-4 text-center">
        <p className="text-2xl font-bold font-display text-primary">{accuracy}%</p>
        <p className="text-[10px] text-muted-foreground">Field Accuracy</p>
      </div>
      <div className="glass-card p-4 text-center">
        <p className="text-2xl font-bold font-display">{validationEntries.length}</p>
        <p className="text-[10px] text-muted-foreground">Total Validated</p>
      </div>
      <div className="glass-card p-4 text-center">
        <p className="text-2xl font-bold font-display text-primary">{validationEntries.filter(v => v.match).length}</p>
        <p className="text-[10px] text-muted-foreground">Correct Matches</p>
      </div>
      <div className="glass-card p-4 text-center">
        <p className="text-2xl font-bold font-display text-destructive">{validationEntries.filter(v => !v.match).length}</p>
        <p className="text-[10px] text-muted-foreground">Mismatches</p>
      </div>
    </div>

    <div className="glass-card p-5">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">ID</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Village</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Predicted</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Actual</th>
              <th className="text-center py-2 px-3 text-muted-foreground font-medium">Match</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Date</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {validationEntries.map(v => (
              <tr key={v.id} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-2.5 px-3 font-mono text-xs">{v.id}</td>
                <td className="py-2.5 px-3 flex items-center gap-1"><MapPin className="w-3 h-3 text-muted-foreground" />{v.village}</td>
                <td className="py-2.5 px-3">{v.predictedCrop}</td>
                <td className="py-2.5 px-3 font-medium">{v.actualCrop}</td>
                <td className="py-2.5 px-3 text-center">
                  {v.match ? <CheckCircle2 className="w-4 h-4 text-primary mx-auto" /> : <XCircle className="w-4 h-4 text-destructive mx-auto" />}
                </td>
                <td className="py-2.5 px-3 text-muted-foreground">{v.date}</td>
                <td className="py-2.5 px-3 text-xs text-muted-foreground">{v.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default GroundValidation;
