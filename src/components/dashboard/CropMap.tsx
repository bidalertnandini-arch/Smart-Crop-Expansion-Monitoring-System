import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ZoomIn } from 'lucide-react';
import { suitabilityZones, parcelData, CROP_COLORS } from '@/data/mockData';

const CropMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [activeLayer, setActiveLayer] = useState<'crops' | 'suitability' | 'ndvi'>('crops');
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      const L = await import('leaflet');
      await import('leaflet/dist/leaflet.css');

      const map = L.map(mapRef.current!, {
        center: [15.2, 79.0],
        zoom: 7,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '©OpenStreetMap ©CARTO',
        maxZoom: 19,
      }).addTo(map);

      // Add classification dots with confidence color coding
      parcelData.forEach((parcel) => {
        const color = parcel.confLevel === 'High' ? '#10b981' : parcel.confLevel === 'Medium' ? '#f59e0b' : '#ef4444';
        
        const circle = L.circleMarker([parcel.lat, parcel.lng], {
          radius: 8,
          fillColor: activeLayer === 'crops' ? (CROP_COLORS[parcel.crop] || '#4ade80') : color,
          color: parcel.expansionPotential && activeLayer === 'suitability' ? '#ffffff' : '#ffffff',
          weight: parcel.expansionPotential && activeLayer === 'suitability' ? 3 : 1,
          opacity: 1,
          fillOpacity: 0.8,
        }).addTo(map);

        circle.bindPopup(`
          <div style="font-family: 'Inter', sans-serif; min-width: 200px; padding: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-weight: 700; color: #111;">Parcel ${parcel.id}</span>
              <span style="font-size: 10px; padding: 2px 6px; border-radius: 99px; background: ${color}20; color: ${color}; font-weight: 600;">
                ${parcel.confidence}% Conf.
              </span>
            </div>
            <p style="font-size: 12px; margin: 0 0 4px 0;"><strong>Crop:</strong> ${parcel.crop}</p>
            <p style="font-size: 12px; margin: 0 0 4px 0;"><strong>Village:</strong> ${parcel.village}</p>
            ${parcel.expansionPotential ? `
              <div style="margin-top: 8px; padding: 6px; background: #f0fdf4; border: 1px dashed #16a34a; border-radius: 6px;">
                <p style="font-size: 11px; color: #16a34a; margin: 0; font-weight: 600;">✨ Expansion Opportunity</p>
                <p style="font-size: 10px; color: #15803d; margin: 2px 0 0 0;">Recommend: ${parcel.recommendedCrop}</p>
              </div>
            ` : ''}
          </div>
        `);
      });

      mapInstanceRef.current = map;
      setMapReady(true);
    };

    initMap();

    return () => {
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
  }, [activeLayer]);

  const layers = [
    { id: 'crops' as const, label: 'Crop Types' },
    { id: 'suitability' as const, label: 'Confidence & Expansion' },
    { id: 'ndvi' as const, label: 'NDVI Analytics' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card overflow-hidden"
    >
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm text-foreground">AI Intelligence Map</h3>
        </div>
        <div className="flex gap-1 bg-secondary/60 rounded-lg p-0.5">
          {layers.map((l) => (
            <button
              key={l.id}
              onClick={() => setActiveLayer(l.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                activeLayer === l.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={mapRef} className="h-[450px] relative">
        {!mapReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-card">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ZoomIn className="w-4 h-4 animate-pulse" />
              <span className="text-sm italic">Loading spatial AI layers…</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-3 border-t border-border/50 bg-secondary/10 flex flex-wrap gap-x-6 gap-y-2">
        {activeLayer === 'crops' ? (
          Object.entries(CROP_COLORS).slice(0, 6).map(([crop, color]) => (
            <div key={crop} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-[11px] text-muted-foreground font-medium">{crop}</span>
            </div>
          ))
        ) : (
          <>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
              <span className="text-[11px] text-muted-foreground">High Confidence</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
              <span className="text-[11px] text-muted-foreground">Medium Confidence</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
              <span className="text-[11px] text-muted-foreground">Low Confidence</span>
            </div>
            <div className="flex items-center gap-1.5 ml-2 border-l border-border pl-4">
              <div className="w-3 h-3 rounded-full border-2 border-primary bg-primary/20" />
              <span className="text-[11px] text-primary font-bold">Expansion Zone</span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default CropMap;
