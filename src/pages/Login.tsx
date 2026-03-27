import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Building2, MapPin, User, Satellite, ArrowRight, Languages } from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();

  const roles = [
    {
      role: 'admin' as UserRole,
      icon: Shield,
      title: t('role.admin'),
      desc: t('role.admin.desc'),
      color: 'bg-primary/10 border-primary/30 text-primary',
      hoverColor: 'hover:border-primary/60 hover:shadow-[0_0_30px_hsl(142_50%_36%/0.15)]',
    },
    {
      role: 'district' as UserRole,
      icon: Building2,
      title: t('role.district'),
      desc: t('role.district.desc'),
      color: 'bg-blue-500/10 border-blue-500/30 text-blue-600',
      hoverColor: 'hover:border-blue-500/60 hover:shadow-[0_0_30px_hsl(200_70%_45%/0.15)]',
    },
    {
      role: 'mandal' as UserRole,
      icon: MapPin,
      title: t('role.mandal'),
      desc: t('role.mandal.desc'),
      color: 'bg-amber-500/10 border-amber-500/30 text-amber-600',
      hoverColor: 'hover:border-amber-500/60 hover:shadow-[0_0_30px_hsl(38_80%_50%/0.15)]',
    },
    {
      role: 'farmer' as UserRole,
      icon: User,
      title: t('role.farmer'),
      desc: t('role.farmer.desc'),
      color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600',
      hoverColor: 'hover:border-emerald-500/60 hover:shadow-[0_0_30px_hsl(160_55%_30%/0.15)]',
    },
  ];

  const handleLogin = (role: UserRole) => {
    login(role);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative">
      <div className="absolute top-6 right-6 flex gap-2 z-50">
        <button 
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded-xl border transition-all font-display text-xs font-bold shadow-sm cursor-pointer ${
            language === 'en' 
              ? 'bg-primary text-primary-foreground border-primary shadow-md scale-105' 
              : 'bg-white/80 border-border text-muted-foreground hover:bg-white hover:text-foreground'
          }`}
        >
          English
        </button>
        <button 
          type="button"
          onClick={() => setLanguage('te')}
          className={`px-4 py-2 rounded-xl border transition-all font-display text-xs font-bold shadow-sm cursor-pointer ${
            language === 'te' 
              ? 'bg-primary text-primary-foreground border-primary shadow-md scale-105' 
              : 'bg-white/80 border-border text-muted-foreground hover:bg-white hover:text-foreground'
          }`}
        >
          తెలుగు
        </button>
      </div>


      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-4">
          <Satellite className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold font-display gradient-text mb-2">{t('app.name')}</h1>
        <p className="text-sm text-muted-foreground max-w-md">
          {t('app.tagline')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full">
        {roles.map((r, i) => (
          <motion.button
            key={r.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleLogin(r.role)}
            className={`group glass-card p-5 text-left border transition-all duration-300 cursor-pointer ${r.color} ${r.hoverColor}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${r.color}`}>
                <r.icon className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-0.5">{r.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
          </motion.button>
        ))}
      </div>

      <p className="text-[10px] text-muted-foreground mt-8">
        Demo Mode — Select a role to explore the system • PoC District: Anantapur
      </p>
    </div>
  );
};

export default Login;
