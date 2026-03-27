import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Target, Filter, Download, CheckCircle, AlertTriangle, Satellite } from 'lucide-react';
import { classificationMetrics, parcelData, confusionMatrix } from '@/data/mockData';
import { MapContainer, TileLayer, CircleMarker, Tooltip as MapTooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import RegionalFilter from '@/components/dashboard/RegionalFilter';
import { toast } from 'sonner';

const cropClasses = ['Finger Millet', 'Pearl Millet', 'Red Gram', 'Groundnut', 'Other'];

const cropColors: Record<string, string> = {
  'Finger Millet': '#4ade80',
  'Pearl Millet': '#facc15',
  'Red Gram': '#f97316',
  'Groundnut': '#a78bfa',
  'Black Gram': '#60a5fa',
  'Sunflower': '#fb923c',
  'Green Gram': '#34d399',
  'Fallow': '#94a3b8',
};

const CropClassification = () => {
  const [selectedMandal, setSelectedMandal] = useState('All');
  const [mapMode, setMapMode] = useState<'Crop' | 'NDVI' | 'NDMI'>('Crop');

  const handleApply = (district: string, mandal: string) => {
    setSelectedMandal(mandal);
    toast.info(`Classification results updated for ${district} — ${mandal}`);
  };

  const filteredParcels = (selectedMandal === 'All' || selectedMandal === 'all' || selectedMandal === 'All Mandals')
    ? parcelData
    : parcelData.filter((p) => p.mandal === selectedMandal);

  const radarData = classificationMetrics.map((m) => ({
    crop: m.crop.split(' ').pop(),
    precision: m.precision,
    recall: m.recall,
    f1: m.f1Score,
  }));

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Header */}
      <div className="mb-2">
        <div className="flex items-center gap-2 mb-1">
          <Satellite className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold font-display text-foreground">Satellite Data Analytics (3–10m Resolution)</h2>
        </div>
        <p className="text-xs text-muted-foreground">Classifying crop types across mandals and districts using Sentinel-2 & Planet imagery to ensure accurate mapping of cultivated areas.</p>
      </div>

      <RegionalFilter onApply={handleApply} />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Overall Accuracy', value: '89.2%', icon: Target, color: 'text-primary' },
          { label: 'Algorithm', value: 'RF + XGBoost', icon: CheckCircle, color: 'text-primary' },
          { label: 'Validation Parcels', value: `${filteredParcels.length}`, icon: Filter, color: 'text-accent' },
          { label: 'Satellite Resolution', value: '3m – 10m', icon: Download, color: 'text-info' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card-hover p-4"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="section-label">{stat.label}</p>
            <p className="text-xl font-bold font-display text-foreground mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* === SATELLITE MAP === */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-0 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 flex-wrap gap-3">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">🛰️ Parcel-Level Crop Classification Map</h3>
            <p className="text-[10px] text-muted-foreground">Hover any marker to view parcel details. Switch layers to see NDVI / NDMI spectral overlays.</p>
          </div>
          {/* Layer Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/60 border border-border/50">
            {(['Crop', 'NDVI', 'NDMI'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setMapMode(mode)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  mapMode === mode ? 'bg-primary text-primary-foreground shadow' : 'text-muted-foreground hover:bg-white/30'
                }`}
              >
                {mode === 'NDVI' ? '🟢 NDVI' : mode === 'NDMI' ? '🔵 NDMI' : '🌾 Crop'}
              </button>
            ))}
          </div>
          {/* Crop Legend (only in crop mode) */}
          {mapMode === 'Crop' && (
            <div className="hidden md:flex flex-wrap gap-3">
              {Object.entries(cropColors).slice(0, 5).map(([crop, color]) => (
                <div key={crop} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: color }} />
                  <span className="text-[10px] text-muted-foreground">{crop}</span>
                </div>
              ))}
            </div>
          )}
          {mapMode === 'NDVI' && (
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">Low NDVI</span>
              <div className="h-3 w-24 rounded" style={{ background: 'linear-gradient(to right, #fef9c3, #4ade80, #166534)' }} />
              <span className="text-[10px] text-muted-foreground">High NDVI</span>
            </div>
          )}
          {mapMode === 'NDMI' && (
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">Dry</span>
              <div className="h-3 w-24 rounded" style={{ background: 'linear-gradient(to right, #e0f2fe, #60a5fa, #1e3a8a)' }} />
              <span className="text-[10px] text-muted-foreground">Moist</span>
            </div>
          )}
        </div>

        {/* Map container */}
        <div style={{ height: '440px', width: '100%', position: 'relative' }}>
          <MapContainer center={[15.9, 79.5]} zoom={7} style={{ height: '100%', width: '100%' }} scrollWheelZoom={true}>
            {/* ESRI World Satellite Imagery */}
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
            />
            {filteredParcels.map((parcel) => {
              const ndvi = ((parcel.confidence - 60) / 40 * 0.65 + 0.1).toFixed(2);
              const ndmi = ((parcel.confidence - 60) / 40 * 0.55 - 0.15).toFixed(2);

              const ndviVal = parseFloat(ndvi);
              const ndviFill = ndviVal > 0.55 ? '#22c55e' : ndviVal > 0.35 ? '#86efac' : '#fef08a';
              const ndmiFill = parseFloat(ndmi) > 0.2 ? '#3b82f6' : parseFloat(ndmi) > 0 ? '#93c5fd' : '#dbeafe';

              const fill = mapMode === 'NDVI' ? ndviFill : mapMode === 'NDMI' ? ndmiFill : (cropColors[parcel.crop] || '#94a3b8');

              return (
                <CircleMarker
                  key={parcel.id}
                  center={[parcel.lat, parcel.lng]}
                  radius={mapMode === 'Crop' ? 9 : 18}
                  pathOptions={{
                    color: '#fff',
                    fillColor: fill,
                    fillOpacity: mapMode === 'Crop' ? 0.85 : 0.72,
                    weight: mapMode === 'Crop' ? 1.5 : 1,
                  }}
                >
                  <MapTooltip permanent={false}>
                    <div className="text-xs space-y-1 min-w-[130px]">
                      <p className="font-bold text-sm">{parcel.village}</p>
                      {mapMode === 'NDVI' && <p>🟢 NDVI: <strong style={{ color: '#16a34a' }}>{ndvi}</strong></p>}
                      {mapMode === 'NDMI' && <p>🔵 NDMI: <strong style={{ color: '#2563eb' }}>{ndmi}</strong></p>}
                      {mapMode === 'Crop' && <p>🌾 Crop: <strong>{parcel.crop}</strong></p>}
                      <p>📍 Mandal: {parcel.mandal}</p>
                      <p>📐 Area: <strong>{parcel.area} ha</strong></p>
                      <p>🎯 Confidence: <strong style={{ color: parcel.confidence >= 90 ? '#16a34a' : '#ca8a04' }}>{parcel.confidence}%</strong></p>
                      {parcel.expansionPotential && <p>⬆️ Expansion Zone: <strong>{parcel.recommendedCrop}</strong></p>}
                    </div>
                  </MapTooltip>
                </CircleMarker>
              );
            })}
          </MapContainer>

          {/* Date timeline strip at bottom of map */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm flex items-center justify-center gap-1 px-4 py-2 z-[1000]">
            <button className="text-white/60 hover:text-white px-2 text-xs">←</button>
            {['01 Jun\'25', '15 Jun\'25', '01 Jul\'25', '15 Jul\'25', '01 Aug\'25', '15 Aug\'25', '01 Sep\'25'].map((date, i) => (
              <button
                key={date}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all ${
                  i === 3
                    ? 'bg-primary text-white'
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div>{date}</div>
                <div className={`text-[8px] mt-0.5 ${i === 3 ? 'text-white/80' : 'text-white/30'}`}>
                  {mapMode === 'NDVI' ? 'S2' : mapMode === 'NDMI' ? 'PS' : 'S2'}
                </div>
              </button>
            ))}
            <button className="text-white/60 hover:text-white px-2 text-xs">→</button>
          </div>
        </div>
      </motion.div>


      {/* Classification metrics + Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm text-foreground mb-4">Per-Class Performance (Validated by e-Panta Ground Truth)</h3>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classificationMetrics} layout="vertical" margin={{ right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" horizontal={false} />
                <XAxis type="number" domain={[70, 100]} tick={{ fill: 'hsl(150 10% 45%)', fontSize: 10 }} />
                <YAxis dataKey="crop" type="category" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 10 }} width={90} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid hsl(140 15% 88%)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="precision" fill="#4ade80" name="Precision" radius={[0, 4, 4, 0]} barSize={8} />
                <Bar dataKey="recall" fill="#f59e0b" name="Recall" radius={[0, 4, 4, 0]} barSize={8} />
                <Bar dataKey="f1Score" fill="#60a5fa" name="F1 Score" radius={[0, 4, 4, 0]} barSize={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2">
            {[{ name: 'Precision', color: '#4ade80' }, { name: 'Recall', color: '#f59e0b' }, { name: 'F1 Score', color: '#60a5fa' }].map((l) => (
              <div key={l.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                <span className="text-[11px] text-muted-foreground">{l.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm text-foreground mb-4">Accuracy Radar</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(140 15% 88%)" />
                <PolarAngleAxis dataKey="crop" tick={{ fill: 'hsl(150 10% 45%)', fontSize: 10 }} />
                <PolarRadiusAxis domain={[70, 100]} tick={{ fill: 'hsl(150 10% 55%)', fontSize: 9 }} />
                <Radar name="Precision" dataKey="precision" stroke="#4ade80" fill="#4ade80" fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Recall" dataKey="recall" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Confusion Matrix */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
        <h3 className="font-display font-semibold text-sm text-foreground mb-4">Confusion Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 text-muted-foreground font-medium">Actual ↓ / Predicted →</th>
                {cropClasses.map((c) => (
                  <th key={c} className="text-center py-2 px-3 text-muted-foreground font-medium">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {confusionMatrix.map((row) => (
                <tr key={row.actual} className="border-t border-border/30">
                  <td className="py-2.5 px-3 font-medium text-foreground">{row.actual}</td>
                  {cropClasses.map((cls) => {
                    const val = row.predicted[cls] || 0;
                    const isDiagonal = row.actual === cls;
                    return (
                      <td key={cls} className="text-center py-2.5 px-3">
                        <span className={`inline-block w-14 py-1 rounded text-xs font-semibold ${
                          isDiagonal ? 'bg-primary/15 text-primary font-bold' : val > 8 ? 'bg-destructive/10 text-destructive' : 'text-muted-foreground'
                        }`}>
                          {val}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Parcel-level table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <h3 className="font-display font-semibold text-sm text-foreground">Parcel-Level Classification Results</h3>
          <span className="text-xs text-muted-foreground">{filteredParcels.length} parcels</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                {['Parcel ID', 'Village', 'Mandal', 'Crop (Satellite Detected)', 'Area (ha)', 'AI Confidence'].map((h) => (
                  <th key={h} className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredParcels.map((p) => (
                <tr key={p.id} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                  <td className="py-2.5 px-4 font-mono text-xs text-foreground">{p.id}</td>
                  <td className="py-2.5 px-4 text-foreground">{p.village}</td>
                  <td className="py-2.5 px-4 text-secondary-foreground">{p.mandal}</td>
                  <td className="py-2.5 px-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cropColors[p.crop] || '#94a3b8' }} />
                      {p.crop}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-secondary-foreground">{p.area}</td>
                  <td className="py-2.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                      p.confidence >= 90 ? 'bg-primary/10 text-primary' : p.confidence >= 85 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {p.confidence >= 90 ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {p.confidence}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default CropClassification;
