import { Cloud, Droplets, Wind, Thermometer, Sun, CloudRain } from 'lucide-react';

const currentWeather = {
  temp: 28.5,
  humidity: 72,
  windSpeed: 12,
  rainfall: 8.2,
  condition: 'Partly Cloudy',
  conditionTE: 'పాక్షికంగా మేఘావృతం',
};

const forecast = [
  { day: 'Today', dayTE: 'ఈరోజు', high: 32, low: 24, rain: 40, icon: CloudRain },
  { day: 'Tomorrow', dayTE: 'రేపు', high: 30, low: 23, rain: 60, icon: CloudRain },
  { day: 'Wed', dayTE: 'బుధ', high: 29, low: 22, rain: 80, icon: CloudRain },
  { day: 'Thu', dayTE: 'గురు', high: 31, low: 24, rain: 30, icon: Cloud },
  { day: 'Fri', dayTE: 'శుక్ర', high: 33, low: 25, rain: 10, icon: Sun },
  { day: 'Sat', dayTE: 'శని', high: 34, low: 26, rain: 5, icon: Sun },
  { day: 'Sun', dayTE: 'ఆది', high: 32, low: 25, rain: 20, icon: Cloud },
];

const alerts = [
  { type: 'rain', message: 'Heavy rainfall expected on Wednesday (80mm). Avoid pesticide spraying.', messageTE: 'బుధవారం భారీ వర్షపాతం (80mm) ఆశించబడుతోంది. పురుగుమందుల పిచికారీ చేయకండి.' },
  { type: 'advisory', message: 'Good time for sowing Red Gram in next 3 days after rain.', messageTE: 'వర్షం తర్వాత 3 రోజుల్లో కంది విత్తడానికి మంచి సమయం.' },
];

const WeatherInfo = () => (
  <div className="max-w-[1000px] mx-auto space-y-6">
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-lg">Weather (వాతావరణం)</h3>
          <p className="text-xs text-muted-foreground">Raptadu, Anantapur District</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold font-display">{currentWeather.temp}°C</p>
          <p className="text-xs text-muted-foreground">{currentWeather.condition} • {currentWeather.conditionTE}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-secondary/30 flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-destructive" />
          <div><p className="text-sm font-semibold">{currentWeather.temp}°C</p><p className="text-[10px] text-muted-foreground">Temperature</p></div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-blue-500" />
          <div><p className="text-sm font-semibold">{currentWeather.humidity}%</p><p className="text-[10px] text-muted-foreground">Humidity</p></div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 flex items-center gap-2">
          <Wind className="w-5 h-5 text-muted-foreground" />
          <div><p className="text-sm font-semibold">{currentWeather.windSpeed} km/h</p><p className="text-[10px] text-muted-foreground">Wind Speed</p></div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 flex items-center gap-2">
          <CloudRain className="w-5 h-5 text-blue-600" />
          <div><p className="text-sm font-semibold">{currentWeather.rainfall} mm</p><p className="text-[10px] text-muted-foreground">Rainfall Today</p></div>
        </div>
      </div>
    </div>

    {alerts.length > 0 && (
      <div className="space-y-2">
        {alerts.map((a, i) => (
          <div key={i} className={`glass-card p-4 border-l-4 ${a.type === 'rain' ? 'border-l-destructive' : 'border-l-primary'}`}>
            <p className="text-sm font-medium">{a.type === 'rain' ? '⚠️' : '💡'} {a.message}</p>
            <p className="text-xs text-primary/80 mt-1">{a.messageTE}</p>
          </div>
        ))}
      </div>
    )}

    <div className="glass-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4">7-Day Forecast (7 రోజుల అంచనా)</h3>
      <div className="grid grid-cols-7 gap-2">
        {forecast.map(f => (
          <div key={f.day} className="text-center p-3 rounded-lg bg-secondary/30">
            <p className="text-xs font-medium">{f.day}</p>
            <p className="text-[10px] text-muted-foreground">{f.dayTE}</p>
            <f.icon className={`w-6 h-6 mx-auto my-2 ${f.rain > 50 ? 'text-blue-500' : f.rain > 20 ? 'text-muted-foreground' : 'text-amber-500'}`} />
            <p className="text-xs font-semibold">{f.high}°</p>
            <p className="text-[10px] text-muted-foreground">{f.low}°</p>
            <p className="text-[10px] text-blue-500 mt-1">{f.rain}%</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default WeatherInfo;
