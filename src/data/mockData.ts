export const CROP_COLORS: Record<string, string> = {
  'Finger Millet': '#4ade80',
  'Pearl Millet': '#22c55e',
  'Foxtail Millet': '#16a34a',
  'Red Gram': '#f59e0b',
  'Black Gram': '#d97706',
  'Green Gram': '#eab308',
  'Groundnut': '#ef4444',
  'Sunflower': '#f97316',
  'Sesame': '#fb923c',
  'Rice': '#60a5fa',
  'Cotton': '#a78bfa',
};

export const mandalStats = [
  { name: 'Anantapur', millets: 3200, pulses: 2800, oilseeds: 4100, accuracy: 89 },
  { name: 'Kurnool', millets: 2800, pulses: 3500, oilseeds: 3200, accuracy: 87 },
  { name: 'Prakasam', millets: 1900, pulses: 4200, oilseeds: 2600, accuracy: 91 },
  { name: 'Chittoor', millets: 4100, pulses: 1800, oilseeds: 1900, accuracy: 85 },
  { name: 'Kadapa', millets: 2600, pulses: 3100, oilseeds: 3800, accuracy: 88 },
  { name: 'Nellore', millets: 1200, pulses: 2400, oilseeds: 2100, accuracy: 92 },
  { name: 'Guntur', millets: 1800, pulses: 3800, oilseeds: 2900, accuracy: 86 },
];

export const cropDistribution = [
  { name: 'Finger Millet', area: 12400, percentage: 18, trend: 5.2 },
  { name: 'Pearl Millet', area: 9800, percentage: 14, trend: 3.1 },
  { name: 'Red Gram', area: 15600, percentage: 22, trend: -1.4 },
  { name: 'Black Gram', area: 8200, percentage: 12, trend: 7.8 },
  { name: 'Groundnut', area: 18300, percentage: 26, trend: 2.3 },
  { name: 'Sunflower', area: 5700, percentage: 8, trend: 12.1 },
];

export const monthlyNDVI = [
  { month: 'Jun', millets: 0.15, pulses: 0.12, oilseeds: 0.18 },
  { month: 'Jul', millets: 0.35, pulses: 0.28, oilseeds: 0.32 },
  { month: 'Aug', millets: 0.62, pulses: 0.55, oilseeds: 0.58 },
  { month: 'Sep', millets: 0.78, pulses: 0.72, oilseeds: 0.71 },
  { month: 'Oct', millets: 0.71, pulses: 0.68, oilseeds: 0.65 },
  { month: 'Nov', millets: 0.45, pulses: 0.52, oilseeds: 0.42 },
];

export const suitabilityZones = [
  { id: 1, lat: 15.8281, lng: 78.0373, mandal: 'Anantapur East', crop: 'Finger Millet', score: 0.92, soil: 'Red Sandy Loam', rainfall: 520, temperature: 28.5, historicalYield: 1.8 },
  { id: 2, lat: 15.4909, lng: 78.4867, mandal: 'Kurnool South', crop: 'Red Gram', score: 0.88, soil: 'Black Cotton', rainfall: 610, temperature: 30.2, historicalYield: 1.2 },
  { id: 3, lat: 15.7124, lng: 79.3200, mandal: 'Prakasam Central', crop: 'Groundnut', score: 0.85, soil: 'Red Loam', rainfall: 680, temperature: 29.1, historicalYield: 2.1 },
  { id: 4, lat: 13.6288, lng: 79.4192, mandal: 'Chittoor West', crop: 'Pearl Millet', score: 0.91, soil: 'Red Sandy', rainfall: 490, temperature: 27.8, historicalYield: 1.5 },
  { id: 5, lat: 14.4673, lng: 78.8242, mandal: 'Kadapa North', crop: 'Sunflower', score: 0.79, soil: 'Alluvial', rainfall: 570, temperature: 31.0, historicalYield: 0.9 },
  { id: 6, lat: 14.4426, lng: 79.9865, mandal: 'Nellore Rural', crop: 'Black Gram', score: 0.86, soil: 'Coastal Alluvial', rainfall: 890, temperature: 29.5, historicalYield: 1.1 },
  { id: 7, lat: 16.3067, lng: 80.4365, mandal: 'Guntur East', crop: 'Green Gram', score: 0.83, soil: 'Black Cotton', rainfall: 750, temperature: 30.8, historicalYield: 1.3 },
];

export const overviewStats = [
  { label: 'Total Area Mapped', value: '70,000', unit: 'hectares', change: 12.5, icon: 'map' },
  { label: 'Classification Accuracy', value: '89.2', unit: '%', change: 3.1, icon: 'target' },
  { label: 'Expansion Zones Found', value: '142', unit: 'parcels', change: 28.4, icon: 'expand' },
  { label: 'Expansion Forecast (Q4)', value: '+14.2', unit: '%', change: 5.2, icon: 'forecast' },
  { label: 'Active Districts', value: '7', unit: 'of 7', change: 0, icon: 'check' },
];

export const soilSuitability = [
  { soil: 'Red Sandy Loam', millets: 92, pulses: 65, oilseeds: 78 },
  { soil: 'Black Cotton', millets: 55, pulses: 90, oilseeds: 72 },
  { soil: 'Red Loam', millets: 80, pulses: 70, oilseeds: 88 },
  { soil: 'Alluvial', millets: 60, pulses: 85, oilseeds: 80 },
  { soil: 'Coastal Alluvial', millets: 45, pulses: 82, oilseeds: 68 },
];

// Confusion matrix for classification accuracy
export const confusionMatrix = [
  { actual: 'Finger Millet', predicted: { 'Finger Millet': 245, 'Pearl Millet': 12, 'Red Gram': 3, 'Groundnut': 5, 'Other': 2 } },
  { actual: 'Pearl Millet', predicted: { 'Finger Millet': 8, 'Pearl Millet': 198, 'Red Gram': 5, 'Groundnut': 7, 'Other': 4 } },
  { actual: 'Red Gram', predicted: { 'Finger Millet': 2, 'Pearl Millet': 6, 'Red Gram': 310, 'Groundnut': 8, 'Other': 6 } },
  { actual: 'Groundnut', predicted: { 'Finger Millet': 4, 'Pearl Millet': 3, 'Red Gram': 11, 'Groundnut': 356, 'Other': 9 } },
  { actual: 'Other', predicted: { 'Finger Millet': 5, 'Pearl Millet': 7, 'Red Gram': 4, 'Groundnut': 6, 'Other': 180 } },
];

export const classificationMetrics = [
  { crop: 'Finger Millet', precision: 91.7, recall: 89.2, f1Score: 90.4, support: 267 },
  { crop: 'Pearl Millet', precision: 87.6, recall: 89.2, f1Score: 88.4, support: 222 },
  { crop: 'Red Gram', precision: 93.1, recall: 93.4, f1Score: 93.2, support: 332 },
  { crop: 'Groundnut', precision: 93.2, recall: 92.9, f1Score: 93.0, support: 383 },
  { crop: 'Black Gram', precision: 86.4, recall: 87.1, f1Score: 86.7, support: 178 },
  { crop: 'Sunflower', precision: 85.8, recall: 86.2, f1Score: 86.0, support: 124 },
  { crop: 'Green Gram', precision: 87.1, recall: 86.8, f1Score: 86.9, support: 156 },
];

export const parcelData = [
  { id: 'P001', village: 'Raptadu Village', mandal: 'Raptadu', crop: 'Finger Millet', area: 2.4, confidence: 94, confLevel: 'High', expansionPotential: false, lat: 15.82, lng: 77.98 },
  { id: 'P002', village: 'Raptadu Village', mandal: 'Raptadu', crop: 'Groundnut', area: 3.1, confidence: 91, confLevel: 'High', expansionPotential: false, lat: 15.83, lng: 77.99 },
  { id: 'P003', village: 'Guntakal Town', mandal: 'Guntakal', crop: 'Pearl Millet', area: 1.8, confidence: 88, confLevel: 'High', expansionPotential: false, lat: 15.67, lng: 77.38 },
  { id: 'P004', village: 'Adoni Rural', mandal: 'Adoni', crop: 'Red Gram', area: 4.2, confidence: 86, confLevel: 'High', expansionPotential: true, recommendedCrop: 'Millets', lat: 15.63, lng: 77.27 },
  { id: 'P005', village: 'Yemmiganur Area', mandal: 'Yemmiganur', crop: 'Black Gram', area: 2.7, confidence: 86, confLevel: 'High', expansionPotential: false, lat: 15.77, lng: 77.48 },
  { id: 'P006', village: 'Markapur Colony', mandal: 'Markapur', crop: 'Sunflower', area: 5.3, confidence: 87, confLevel: 'High', expansionPotential: true, recommendedCrop: 'Pulses', lat: 15.74, lng: 79.27 },
  { id: 'P007', village: 'Darsi Village', mandal: 'Darsi', crop: 'Red Gram', area: 3.6, confidence: 90, confLevel: 'High', expansionPotential: false, lat: 15.77, lng: 79.68 },
  { id: 'P008', village: 'Madanapalle West', mandal: 'Madanapalle', crop: 'Finger Millet', area: 2.9, confidence: 95, confLevel: 'High', expansionPotential: false, lat: 13.56, lng: 78.50 },
  { id: 'P013', village: 'Tenali North', mandal: 'Tenali', crop: 'Red Gram', area: 3.8, confidence: 93, confLevel: 'High', expansionPotential: false, lat: 16.24, lng: 80.64 },
  { id: 'P014', village: 'Tenali South', mandal: 'Tenali', crop: 'Fallow', area: 2.1, confidence: 0, confLevel: 'N/A', expansionPotential: true, recommendedCrop: 'Oilseeds', lat: 16.23, lng: 80.65 },
  { id: 'P015', village: 'Guntur Rural', mandal: 'Guntur East', crop: 'Pearl Millet', area: 4.5, confidence: 87, confLevel: 'High', expansionPotential: false, lat: 16.31, lng: 80.44 },
  { id: 'P016', village: 'Narasaraopet West', mandal: 'Narasaraopet', crop: 'Fallow', area: 3.2, confidence: 0, confLevel: 'N/A', expansionPotential: true, recommendedCrop: 'Millets', lat: 16.23, lng: 80.05 },
  { id: 'P017', village: 'Chinakakani', mandal: 'Mangalagiri', crop: 'Finger Millet', area: 3.5, confidence: 92, confLevel: 'High', expansionPotential: false, lat: 16.31, lng: 80.43 },
  { id: 'P018', village: 'Nidamarru', mandal: 'Mangalagiri', crop: 'Black Gram', area: 2.1, confidence: 85, confLevel: 'High', expansionPotential: true, recommendedCrop: 'Millets', lat: 16.29, lng: 80.45 },
  { id: 'P019', village: 'Angalakuduru', mandal: 'Tenali', crop: 'Finger Millet', area: 4.2, confidence: 90, confLevel: 'High', expansionPotential: false, lat: 16.24, lng: 80.64 },
  { id: 'P020', village: 'Burripalem', mandal: 'Tenali', crop: 'Groundnut', area: 2.8, confidence: 88, confLevel: 'High', expansionPotential: false, lat: 16.22, lng: 80.63 },
  { id: 'P021', village: 'Mamidipudi', mandal: 'Ponnur', crop: 'Sunflower', area: 5.1, confidence: 75, confLevel: 'Medium', expansionPotential: true, recommendedCrop: 'Pulses', lat: 16.07, lng: 80.55 },
  { id: 'P022', village: 'Jillellamudi', mandal: 'Ponnur', crop: 'Red Gram', area: 3.3, confidence: 89, confLevel: 'High', expansionPotential: false, lat: 16.09, lng: 80.56 },
  { id: 'P023', village: 'Lam', mandal: 'Tadikonda', crop: 'Fallow', area: 4.5, confidence: 0, confLevel: 'N/A', expansionPotential: true, recommendedCrop: 'Oilseeds', lat: 16.28, lng: 80.36 },
  { id: 'P024', village: 'Ponnekallu', mandal: 'Tadikonda', crop: 'Pearl Millet', area: 2.7, confidence: 94, confLevel: 'High', expansionPotential: false, lat: 16.3, lng: 80.34 },
  { id: 'P025', village: 'Dharanikota', mandal: 'Amaravathi', crop: 'Green Gram', area: 3.8, confidence: 82, confLevel: 'High', expansionPotential: false, lat: 16.57, lng: 80.36 },
  { id: 'P026', village: 'Undavalli', mandal: 'Amaravathi', crop: 'Fallow', area: 2.9, confidence: 0, confLevel: 'N/A', expansionPotential: true, recommendedCrop: 'Millets', lat: 16.48, lng: 80.58 },
];

// Suitability scoring breakdown
export const suitabilityBreakdown = [
  { mandal: 'Anantapur East', crop: 'Finger Millet', soilScore: 95, rainScore: 78, tempScore: 92, yieldScore: 88, overall: 88.4, recommendation: 'Highly recommended for expansion', currentArea: 1200, potentialArea: 3500 },
  { mandal: 'Kurnool South', crop: 'Red Gram', soilScore: 90, rainScore: 85, tempScore: 80, yieldScore: 72, overall: 83.2, recommendation: 'Good potential with irrigation support', currentArea: 800, potentialArea: 2200 },
  { mandal: 'Prakasam Central', crop: 'Groundnut', soilScore: 82, rainScore: 88, tempScore: 85, yieldScore: 92, overall: 86.6, recommendation: 'Excellent yield history, expand', currentArea: 1500, potentialArea: 3800 },
  { mandal: 'Chittoor West', crop: 'Pearl Millet', soilScore: 88, rainScore: 72, tempScore: 90, yieldScore: 78, overall: 82.0, recommendation: 'Suitable with drought-resistant varieties', currentArea: 600, potentialArea: 1800 },
  { mandal: 'Kadapa North', crop: 'Sunflower', soilScore: 75, rainScore: 80, tempScore: 70, yieldScore: 65, overall: 73.5, recommendation: 'Moderate potential, needs soil amendment', currentArea: 400, potentialArea: 1100 },
  { mandal: 'Nellore Rural', crop: 'Black Gram', soilScore: 85, rainScore: 92, tempScore: 82, yieldScore: 78, overall: 85.0, recommendation: 'Favorable monsoon conditions', currentArea: 700, potentialArea: 2000 },
  { mandal: 'Guntur East', crop: 'Green Gram', soilScore: 88, rainScore: 82, tempScore: 76, yieldScore: 80, overall: 82.4, recommendation: 'Good rotation crop potential', currentArea: 500, potentialArea: 1500 },
  { mandal: 'Palnadu North', crop: 'Red Gram', soilScore: 92, rainScore: 88, tempScore: 84, yieldScore: 81, overall: 86.2, recommendation: 'Ideal intercropping with Millets', currentArea: 1100, potentialArea: 2900 },
  { mandal: 'Bapatla Coastal', crop: 'Black Gram', soilScore: 89, rainScore: 95, tempScore: 84, yieldScore: 90, overall: 89.5, recommendation: 'Perfect for Rabi expansion after Rice', currentArea: 1400, potentialArea: 4200 },
  { mandal: 'Nandyal East', crop: 'Sunflower', soilScore: 81, rainScore: 78, tempScore: 88, yieldScore: 75, overall: 80.5, recommendation: 'Good potential, monitor soil moisture', currentArea: 350, potentialArea: 1200 },
  { mandal: 'Sri Sathya Sai', crop: 'Groundnut', soilScore: 84, rainScore: 70, tempScore: 92, yieldScore: 85, overall: 82.7, recommendation: 'Focus on drought-resistant varieties', currentArea: 1800, potentialArea: 3100 },
];

// Farmer advisories
export const farmerAdvisories = [
  {
    id: 'ADV001',
    mandal: 'Anantapur East',
    crop: 'Finger Millet',
    village: 'Raptadu',
    farmerCount: 245,
    titleEn: 'Improve Yield: Switch to Finger Millet',
    titleTe: 'మెరుగైన దిగుబడి కోసం రాగి పంటకు మారండి',
    messageEn: 'Your parcel shows 92% suitability for Finger Millet. Diversify your crops to improve yield & soil health. Get ₹4,500/acre subsidy under NFSM at your RSK.',
    messageTe: 'మీ భూమి రాగికి 92% అనుకూలం. దిగుబడిని పెంచడానికి పంట మార్పిడి చేయండి. NFSM కింద ₹4,500 సబ్సిడీ కోసం మీ RSK ని సంప్రదించండి.',
    status: 'sent',
    sentDate: '2025-07-15',
    channel: 'SMS',
  },
  {
    id: 'ADV002',
    mandal: 'Kurnool South',
    crop: 'Red Gram',
    village: 'Adoni',
    farmerCount: 189,
    titleEn: 'Yield Boost: Red Gram Opportunity',
    titleTe: 'దిగుబడి పెంపు: కందిపంట అవకాశం',
    messageEn: 'Black cotton soil is ideal for Red Gram. Promoting diversification for 12q/ha yield boost. Apply through RSK for NFSM support by Aug 15.',
    messageTe: 'నల్ల రేగడి నేల కందికి అనుకూలం. దిగుబడిని పెంచడానికి పంట వైవిధ్యతను ప్రోత్సహిస్తున్నాము. హెక్టారుకు 12 క్వింటాళ్లు ఆశించవచ్చు.',
    status: 'sent',
    sentDate: '2025-07-18',
    channel: 'SMS',
  },
  {
    id: 'ADV003',
    mandal: 'Prakasam Central',
    crop: 'Groundnut',
    village: 'Markapur',
    farmerCount: 312,
    titleEn: 'Groundnut Expansion with NMEO Support',
    titleTe: 'NMEO మద్దతుతో వేరుశనగ విస్తరణ',
    messageEn: 'Satellite data shows excellent groundnut suitability in Markapur. NMEO scheme offers ₹6,000/hectare for oilseed expansion. Visit your RSK for details.',
    messageTe: 'ఉపగ్రహ డేటా మార్కాపురంలో వేరుశనగ పంటకు అద్భుతమైన అనుకూలతను చూపిస్తుంది. NMEO పథకం నూనెగింజల విస్తరణకు హెక్టారుకు ₹6,000 అందిస్తుంది.',
    status: 'pending',
    sentDate: '',
    channel: 'Mobile App',
  },
  {
    id: 'ADV004',
    mandal: 'Chittoor West',
    crop: 'Pearl Millet',
    village: 'Madanapalle',
    farmerCount: 178,
    titleEn: 'Pearl Millet: Drought-Resistant Choice',
    titleTe: 'సజ్జ: కరువు నిరోధక ఎంపిక',
    messageEn: 'Low rainfall areas like Madanapalle are ideal for Pearl Millet. New drought-resistant varieties available at RSK. NFSM subsidy applicable.',
    messageTe: 'మదనపల్లె వంటి తక్కువ వర్షపాతం ప్రాంతాలు సజ్జకు అనుకూలం. RSK వద్ద కొత్త కరువు నిరోధక రకాలు అందుబాటులో ఉన్నాయి.',
    status: 'draft',
    sentDate: '',
    channel: 'SMS',
  },
  {
    id: 'ADV005',
    mandal: 'Nellore Rural',
    crop: 'Black Gram',
    village: 'Kavali',
    farmerCount: 156,
    titleEn: 'Black Gram After Rice: Maximize Your Land',
    titleTe: 'వరి తర్వాత మినుము: మీ భూమిని గరిష్టంగా ఉపయోగించండి',
    messageEn: 'Coastal alluvial soils with good monsoon are perfect for Black Gram as a second crop. Diversify with NFSM support — ₹3,500/acre.',
    messageTe: 'మంచి రుతుపవనాలతో తీర ఒండ్రు నేలలు రెండవ పంటగా మినుముకు అనుకూలం. NFSM మద్దతుతో వైవిధ్యం చేయండి — ఎకరాకు ₹3,500.',
    status: 'sent',
    sentDate: '2025-07-20',
    channel: 'SMS',
  },
  {
    id: 'ADV006',
    mandal: 'Guntur East',
    crop: 'Green Gram',
    village: 'Mangalagiri',
    farmerCount: 420,
    titleEn: 'Intercropping Alert: Maize & Green Gram',
    titleTe: 'అంతరపంట సిఫార్సు: మొక్కజొన్న & పెసర',
    messageEn: 'Boost soil nitrogen by intercropping Maize with Green Gram this season. Contact RSK for quality seeds and NFSM financial layout.',
    messageTe: 'ఈ సీజన్‌లో మొక్కజొన్న మరియు పెసర అంతరపంటగా వేయండి. నాణ్యమైన విత్తనాల కోసం మీ RSK ని సంప్రదించండి.',
    status: 'pending',
    sentDate: '',
    channel: 'App Push',
  },
  {
    id: 'ADV007',
    mandal: 'Tenali',
    crop: 'Black Gram',
    village: 'Burripalem',
    farmerCount: 115,
    titleEn: 'Post-Monsoon Expansion: Black Gram',
    titleTe: 'రుతుపవనాల తర్వాత: మినుము పంట అవకాశం',
    messageEn: 'AI suitability models indicate your land is primed for Black Gram following the recent rains. Guaranteed procurement available.',
    messageTe: 'ఇటీవలి వర్షాల తర్వాత మీ భూమి మినుముకు అనుకూలంగా ఉంది. ప్రభుత్వ కొనుగోలు హామీ ఉంది.',
    status: 'draft',
    sentDate: '',
    channel: 'SMS',
  },
];

// Scheme monitoring data
export const schemeData = {
  nfsm: {
    name: 'National Food Security Mission (NFSM)',
    year: '2025-26',
    targets: [
      { crop: 'Finger Millet', targetArea: 5000, achievedArea: 3200, targetProduction: 6000, achievedProduction: 3840, budget: 450, utilized: 288 },
      { crop: 'Pearl Millet', targetArea: 3500, achievedArea: 2800, targetProduction: 4200, achievedProduction: 3360, budget: 315, utilized: 252 },
      { crop: 'Red Gram', targetArea: 6000, achievedArea: 5600, targetProduction: 7200, achievedProduction: 6720, budget: 540, utilized: 504 },
      { crop: 'Black Gram', targetArea: 4000, achievedArea: 2400, targetProduction: 4800, achievedProduction: 2880, budget: 360, utilized: 216 },
      { crop: 'Green Gram', targetArea: 3000, achievedArea: 1800, targetProduction: 3600, achievedProduction: 2160, budget: 270, utilized: 162 },
    ],
    totalBeneficiaries: 12450,
    totalBudget: 1935,
    totalUtilized: 1422,
  },
  nmeo: {
    name: 'National Mission on Edible Oils (NMEO)',
    year: '2025-26',
    targets: [
      { crop: 'Groundnut', targetArea: 8000, achievedArea: 6200, targetProduction: 16000, achievedProduction: 12400, budget: 720, utilized: 558 },
      { crop: 'Sunflower', targetArea: 3000, achievedArea: 1800, targetProduction: 4500, achievedProduction: 2700, budget: 270, utilized: 162 },
      { crop: 'Sesame', targetArea: 2000, achievedArea: 1200, targetProduction: 1600, achievedProduction: 960, budget: 180, utilized: 108 },
    ],
    totalBeneficiaries: 8320,
    totalBudget: 1170,
    totalUtilized: 828,
  },
};

export const quarterlyProgress = [
  { quarter: 'Q1', nfsmArea: 2200, nmeoArea: 1800, nfsmBudget: 320, nmeoBudget: 240 },
  { quarter: 'Q2', nfsmArea: 5800, nmeoArea: 4200, nfsmBudget: 680, nmeoBudget: 450 },
  { quarter: 'Q3', nfsmArea: 12400, nmeoArea: 7800, nfsmBudget: 1100, nmeoBudget: 680 },
  { quarter: 'Q4 (Est)', nfsmArea: 15800, nmeoArea: 9200, nfsmBudget: 1422, nmeoBudget: 828 },
];
