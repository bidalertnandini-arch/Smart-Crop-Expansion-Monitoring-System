import { Lightbulb, TrendingUp, IndianRupee, Droplets } from 'lucide-react';

const recommendations = [
  {
    crop: 'Finger Millet',
    cropTE: 'రాగి',
    score: 92,
    reason: 'Your soil (Red Sandy Loam) and rainfall pattern are ideal for Finger Millet. Government provides ₹4,500/acre subsidy under NFSM.',
    reasonTE: 'మీ నేల (ఎర్ర ఇసుక లోమ్) మరియు వర్షపాతం రాగికి అనుకూలం. ప్రభుత్వం NFSM కింద ఎకరాకు ₹4,500 సబ్సిడీ అందిస్తుంది.',
    expectedYield: '1.8 tonnes/ha',
    subsidy: '₹4,500/acre',
    waterNeeds: 'Low',
  },
  {
    crop: 'Red Gram',
    cropTE: 'కంది',
    score: 85,
    reason: 'Red Gram thrives in your region with minimal irrigation. Good market price expected this season. NFSM support available.',
    reasonTE: 'కంది మీ ప్రాంతంలో తక్కువ నీటిపారుదలతో బాగా పెరుగుతుంది. ఈ సీజన్‌లో మంచి మార్కెట్ ధర ఆశించబడుతోంది.',
    expectedYield: '1.2 tonnes/ha',
    subsidy: '₹3,500/acre',
    waterNeeds: 'Low',
  },
  {
    crop: 'Groundnut',
    cropTE: 'వేరుశనగ',
    score: 78,
    reason: 'Groundnut can be a profitable oilseed crop. NMEO scheme offers ₹6,000/hectare for expansion. Contact RSK for seeds.',
    reasonTE: 'వేరుశనగ లాభదాయకమైన నూనెగింజల పంట. NMEO పథకం విస్తరణకు హెక్టారుకు ₹6,000 అందిస్తుంది.',
    expectedYield: '2.1 tonnes/ha',
    subsidy: '₹6,000/hectare',
    waterNeeds: 'Medium',
  },
];

const Recommendations = () => (
  <div className="max-w-[1000px] mx-auto space-y-6">
    <div className="glass-card p-5">
      <div className="flex items-center gap-3">
        <Lightbulb className="w-6 h-6 text-amber-500" />
        <div>
          <h3 className="font-display font-semibold">Crop Recommendations (పంట సిఫార్సులు)</h3>
          <p className="text-xs text-muted-foreground">AI-powered suggestions based on your soil, weather, and location</p>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      {recommendations.map((r, i) => (
        <div key={r.crop} className={`glass-card p-5 ${i === 0 ? 'border-primary/30' : ''}`}>
          {i === 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold mb-2 inline-block">⭐ Top Recommendation</span>}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-display font-semibold text-lg">{r.crop} <span className="text-primary text-sm">({r.cropTE})</span></h4>
            </div>
            <span className={`stat-indicator text-base font-bold ${r.score >= 90 ? 'stat-up' : r.score >= 80 ? 'bg-amber-100 text-amber-700' : 'bg-muted text-muted-foreground'}`}>
              {r.score}% Match
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div className="p-3 rounded-lg bg-secondary/30">
              <p className="text-xs">{r.reason}</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-xs">{r.reasonTE}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
              <TrendingUp className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs font-semibold">{r.expectedYield}</p>
                <p className="text-[10px] text-muted-foreground">Expected Yield</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
              <IndianRupee className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-semibold">{r.subsidy}</p>
                <p className="text-[10px] text-muted-foreground">Subsidy Available</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
              <Droplets className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-semibold">{r.waterNeeds}</p>
                <p className="text-[10px] text-muted-foreground">Water Needs</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Recommendations;
