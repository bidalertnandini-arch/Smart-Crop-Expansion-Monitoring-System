import { IndianRupee, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

const prices = [
  { crop: 'Finger Millet', cropTE: 'రాగి', msp: 3846, market: 4200, unit: '₹/quintal', trend: 5.2, mandi: 'Anantapur' },
  { crop: 'Pearl Millet', cropTE: 'సజ్జ', msp: 2500, market: 2650, unit: '₹/quintal', trend: 3.1, mandi: 'Anantapur' },
  { crop: 'Red Gram', cropTE: 'కంది', msp: 7000, market: 7800, unit: '₹/quintal', trend: 8.4, mandi: 'Kurnool' },
  { crop: 'Black Gram', cropTE: 'మినుము', msp: 6950, market: 7200, unit: '₹/quintal', trend: -2.1, mandi: 'Guntur' },
  { crop: 'Groundnut', cropTE: 'వేరుశనగ', msp: 6377, market: 6900, unit: '₹/quintal', trend: 4.5, mandi: 'Anantapur' },
  { crop: 'Sunflower', cropTE: 'పొద్దుతిరుగుడు', msp: 6760, market: 7100, unit: '₹/quintal', trend: 1.8, mandi: 'Kadapa' },
  { crop: 'Green Gram', cropTE: 'పెసర', msp: 8558, market: 9200, unit: '₹/quintal', trend: 6.2, mandi: 'Guntur' },
];

const MarketPrices = () => (
  <div className="max-w-[1000px] mx-auto space-y-6">
    <div className="glass-card p-5">
      <div className="flex items-center gap-3">
        <IndianRupee className="w-6 h-6 text-amber-500" />
        <div>
          <h3 className="font-display font-semibold">Market Prices (మార్కెట్ ధరలు)</h3>
          <p className="text-xs text-muted-foreground">Current MSP and market rates for Kharif crops</p>
        </div>
      </div>
    </div>

    <div className="space-y-3">
      {prices.map(p => (
        <div key={p.crop} className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h4 className="font-semibold text-sm">{p.crop} <span className="text-primary text-xs">({p.cropTE})</span></h4>
                <p className="text-[10px] text-muted-foreground">Mandi: {p.mandi}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">MSP</p>
                <p className="text-sm font-semibold">₹{p.msp.toLocaleString()}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">Market</p>
                <p className="text-sm font-bold text-primary">₹{p.market.toLocaleString()}</p>
              </div>
              <span className={`stat-indicator ${p.trend >= 0 ? 'stat-up' : 'stat-down'}`}>
                {p.trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(p.trend)}%
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="glass-card p-4 bg-primary/5 border-primary/10">
      <p className="text-xs text-center text-muted-foreground">
        💡 Market prices are updated daily from APMC mandis. Contact your RSK for selling guidance.
      </p>
      <p className="text-xs text-center text-primary/80 mt-1">
        మార్కెట్ ధరలు ప్రతిరోజూ APMC మండీల నుండి అప్‌డేట్ చేయబడతాయి. అమ్మకపు సలహా కోసం మీ RSK ని సంప్రదించండి.
      </p>
    </div>
  </div>
);

export default MarketPrices;
