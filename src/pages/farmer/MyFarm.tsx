import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Crop, Droplets, Thermometer, TrendingUp } from 'lucide-react';

const farmParcels = [
  { id: 'P001', crop: 'Finger Millet', cropTE: 'రాగి', area: 2.4, status: 'Growing', ndvi: 0.72, soilType: 'Red Sandy Loam', lastIrrigation: '2025-07-20' },
  { id: 'P002', crop: 'Groundnut', cropTE: 'వేరుశనగ', area: 3.1, status: 'Growing', ndvi: 0.68, soilType: 'Red Sandy Loam', lastIrrigation: '2025-07-18' },
];

const MyFarm = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-[1000px] mx-auto space-y-6">
      <div className="glass-card p-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="text-2xl">👨‍🌾</span>
          </div>
          <div>
            <h2 className="font-display font-bold text-lg">{user?.name}</h2>
            {user?.nameTE && <p className="text-sm text-primary">{user.nameTE}</p>}
            <p className="text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 inline mr-1" />
              {user?.village}, {user?.mandal}, {user?.district}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-xl font-bold font-display">{farmParcels.length}</p>
          <p className="text-[10px] text-muted-foreground">Total Parcels</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xl font-bold font-display">{farmParcels.reduce((s, p) => s + p.area, 0).toFixed(1)}</p>
          <p className="text-[10px] text-muted-foreground">Total Area (ha)</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xl font-bold font-display text-primary">{farmParcels.length}</p>
          <p className="text-[10px] text-muted-foreground">Crops Growing</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xl font-bold font-display text-primary">Good</p>
          <p className="text-[10px] text-muted-foreground">Health Status</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display font-semibold text-sm">My Parcels (నా భూమి)</h3>
        {farmParcels.map(p => (
          <div key={p.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold">{p.crop} <span className="text-primary text-sm">({p.cropTE})</span></h4>
                <p className="text-xs text-muted-foreground">Parcel {p.id} • {p.area} hectares</p>
              </div>
              <span className="stat-up">{p.status}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-secondary/30">
                <TrendingUp className="w-4 h-4 text-primary mb-1" />
                <p className="text-xs font-semibold">NDVI: {p.ndvi}</p>
                <p className="text-[10px] text-muted-foreground">Vegetation Health</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30">
                <Droplets className="w-4 h-4 text-blue-500 mb-1" />
                <p className="text-xs font-semibold">{p.lastIrrigation}</p>
                <p className="text-[10px] text-muted-foreground">Last Irrigation</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30">
                <Thermometer className="w-4 h-4 text-amber-500 mb-1" />
                <p className="text-xs font-semibold">{p.soilType}</p>
                <p className="text-[10px] text-muted-foreground">Soil Type</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30">
                <Crop className="w-4 h-4 text-emerald-500 mb-1" />
                <p className="text-xs font-semibold">{p.area} ha</p>
                <p className="text-[10px] text-muted-foreground">Area</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyFarm;
