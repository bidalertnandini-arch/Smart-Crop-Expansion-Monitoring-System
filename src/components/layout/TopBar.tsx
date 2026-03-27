import { Bell, Download, Search, Languages } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

const TopBar = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const getPageInfo = () => {
    switch (location.pathname) {
      case '/': return { title: t(user?.role === 'admin' ? 'nav.state_dashboard' : 'nav.dashboard'), desc: t('app.tagline') };
      case '/classification': return { title: t('nav.classification'), desc: t('app.tagline') };
      case '/suitability': return { title: t('nav.suitability'), desc: t('app.tagline') };
      case '/advisories': return { title: t('nav.advisories'), desc: t('app.tagline') };
      case '/schemes': return { title: t('nav.schemes'), desc: t('app.tagline') };
      case '/admin/district-analytics': return { title: t('nav.analytics'), desc: t('app.tagline') };
      case '/admin/model-performance': return { title: t('nav.performance'), desc: t('app.tagline') };
      default: return { title: t('nav.dashboard'), desc: t('app.tagline') };
    }
  };

  const page = getPageInfo();
  const [showLocales, setShowLocales] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDownload = () => {
    import('sonner').then(m => m.toast.promise(new Promise(resolve => {
      setTimeout(() => {
        const content = "Entity,Mapped Area (ha),Status,Confidence\nAnantapur,18500,Active,92%\nKurnool,14200,Active,88%\nPrakasam,16300,Active,91%";
        const blob = new Blob([content], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CropSense_Export_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        resolve(true);
      }, 1500);
    }), {
      loading: 'Compiling real-time data export...',
      success: 'Export downloaded successfully as CSV.',
      error: 'Export failed'
    }));
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border/50 bg-card/50 backdrop-blur-sm relative z-[100]">
      <div className="pl-12 lg:pl-0">
        <h2 className="text-lg font-bold font-display text-foreground">{page.title}</h2>
        <p className="text-[10px] text-muted-foreground line-clamp-1">{page.desc}</p>
      </div>
      <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/50 border border-border/50 relative z-30">
        <button 
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            language === 'en' 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'text-muted-foreground hover:bg-white/40 hover:text-foreground'
          }`}
        >
          ENG
        </button>
        <button 
          type="button"
          onClick={() => setLanguage('te')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            language === 'te' 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'text-muted-foreground hover:bg-white/40 hover:text-foreground'
          }`}
        >
          తెలుగు
        </button>
      </div>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/60 border border-border/50 relative">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3" />
          <input 
            type="text" 
            placeholder={t('common.search')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-xs bg-transparent border-none outline-none text-foreground pl-5 w-40 placeholder:text-muted-foreground"
          />
        </div>
        <button 
           onClick={handleDownload}
           className="w-9 h-9 rounded-lg bg-secondary/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
           title="Download CSV Export"
        >
          <Download className="w-4 h-4" />
        </button>
        
        <div className="relative">
          <button 
             onClick={() => setShowNotifications(!showNotifications)}
             className="w-9 h-9 rounded-lg bg-secondary/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary" />
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-border/50 flex items-center justify-between">
                <span className="text-sm font-bold font-display">Notifications</span>
                <span className="text-[10px] text-primary cursor-pointer hover:underline">Mark all as read</span>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {[
                  { title: 'New Expansion Zone', desc: 'High potential block detected in Raptadu.', time: '2m ago', active: true },
                  { title: 'NFSM Report Ready', desc: 'Q2 utilization report compiled.', time: '1h ago', active: false },
                  { title: 'Field Sync Complete', desc: 'Raptadu RSK synced 14 validation records.', time: '3h ago', active: false }
                ].map((n, i) => (
                  <div key={i} className={`p-3 text-left border-b border-border/50 hover:bg-secondary/40 transition-colors cursor-pointer ${n.active ? 'bg-primary/5' : ''}`}>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-semibold">{n.title}</span>
                      <span className="text-[9px] text-muted-foreground">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{n.desc}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 text-center border-t border-border/50 bg-secondary/20">
                <button 
                  className="text-[10px] text-primary font-bold hover:underline"
                  onClick={() => setShowNotifications(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {user && (
          <div className="hidden md:flex items-center gap-2 ml-2 px-3 py-1.5 rounded-lg bg-secondary/60 border border-border/50">
            <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-primary text-[10px] font-bold">
              {user.name.charAt(0)}
            </div>
            <span className="text-xs text-foreground font-medium">{user.name.split(' ').slice(-1)[0]}</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
