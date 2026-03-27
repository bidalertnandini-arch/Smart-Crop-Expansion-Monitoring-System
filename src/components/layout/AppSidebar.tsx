import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Layers, MapPin, Users, FileBarChart,
  Satellite, ChevronLeft, ChevronRight, Menu, Shield, Building2,
  Target, Database, Map, TrendingUp, Download, MessageSquare,
  CheckSquare, Home, Lightbulb, Cloud, IndianRupee, LogOut
} from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
}

const navByRole: Record<UserRole, { label: string; items: NavItem[] }[]> = {
  admin: [
    { label: 'Overview', items: [
      { path: '/', label: 'State Dashboard', icon: LayoutDashboard },
    ]},
    { label: 'Analysis', items: [
      { path: '/classification', label: 'Crop Classification', icon: Layers },
      { path: '/suitability', label: 'Suitability Analysis', icon: MapPin },
      { path: '/admin/model-performance', label: 'Model Performance', icon: FileBarChart },
    ]},
    { label: 'Management', items: [
      { path: '/advisories', label: 'Farmer Advisories', icon: Users },
      { path: '/schemes', label: 'Scheme Monitoring', icon: Target },
      { path: '/admin/data-sources', label: 'Data Sources', icon: Database },
      { path: '/admin/users', label: 'User Management', icon: Shield },
    ]},
  ],
  district: [
    { label: 'Overview', items: [
      { path: '/', label: 'District Overview', icon: LayoutDashboard },
    ]},
    { label: 'Analysis', items: [
      { path: '/classification', label: 'Crop Distribution', icon: Layers },
      { path: '/district/suitability', label: 'Suitability Zones', icon: TrendingUp },
    ]},
    { label: 'Reports', items: [
      { path: '/schemes', label: 'Scheme Monitoring', icon: FileBarChart },
    ]},
  ],
  mandal: [
    { label: 'Overview', items: [
      { path: '/', label: 'Mandal Overview', icon: LayoutDashboard },
    ]},
    { label: 'Operations', items: [
      { path: '/classification', label: 'Crop Trends', icon: Layers },
      { path: '/mandal/advisories', label: 'Farmer Advisories', icon: MessageSquare },
      { path: '/mandal/validation', label: 'Ground Validation', icon: CheckSquare },
    ]},
  ],
  farmer: [
    { label: 'My Farm', items: [
      { path: '/', label: 'My Farm', icon: Home },
      { path: '/farmer/recommendations', label: 'Recommendations', icon: Lightbulb },
    ]},
    { label: 'Information', items: [
      { path: '/farmer/weather', label: 'Weather Info', icon: Cloud },
      { path: '/farmer/market', label: 'Market Prices', icon: IndianRupee },
      { path: '/farmer/messages', label: 'Advisory Messages', icon: MessageSquare },
    ]},
  ],
};

const roleLabels: Record<UserRole, { label: string; color: string }> = {
  admin: { label: 'State Admin', color: 'bg-primary/10 text-primary' },
  district: { label: 'District Officer', color: 'bg-blue-500/10 text-blue-600' },
  mandal: { label: 'Mandal Officer', color: 'bg-amber-500/10 text-amber-600' },
  farmer: { label: 'Farmer', color: 'bg-emerald-500/10 text-emerald-600' },
};

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const { t } = useLanguage();

  if (!user) return null;

  const sections = navByRole[user.role];
  const roleInfo = roleLabels[user.role];

  // Helper to translate labels
  const getNavLabel = (label: string) => {
    switch(label.toLowerCase()) {
      case 'state dashboard': return t('nav.state_dashboard');
      case 'district overview': return t('nav.dashboard');
      case 'mandal overview': return t('nav.mandal.overview');
      case 'village crop map': return t('nav.mandal.villagemap');
      case 'crop trends': return t('nav.mandal.croptrends');
      case 'ground validation': return t('nav.mandal.validation');
      case 'district analytics': return t('nav.analytics');
      case 'crop classification': return t('nav.classification');
      case 'crop distribution': return t('nav.classification');
      case 'suitability analysis': return t('nav.suitability');
      case 'suitability zones': return t('nav.suitability');
      case 'model performance': return t('nav.performance');
      case 'farmer advisories': return t('nav.advisories');
      case 'scheme monitoring': return t('nav.schemes');
      case 'user management': return t('nav.users');
      case 'data management': return t('nav.data');
      case 'data sources': return t('nav.datasources');
      case 'my farm': return t('nav.farmer.myfarm');
      case 'recommendations': return t('nav.farmer.recommendations');
      case 'weather info': return t('nav.farmer.weather');
      case 'market prices': return t('nav.farmer.market');
      case 'advisory messages': return t('nav.farmer.messages');
      default: return label;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border/50">
        <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
          <Satellite className="w-5 h-5 text-primary" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="text-sm font-bold font-display gradient-text whitespace-nowrap">{t('app.name')}</h1>
            <p className="text-[9px] text-muted-foreground whitespace-nowrap">{t('app.desc')}</p>
          </motion.div>
        )}
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-border/50">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${roleInfo.color}`}>
            {t(`role.${user.role}`)}
          </span>
          <p className="text-[10px] text-muted-foreground mt-1 truncate">{user.name}</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto">
        {sections.map(section => (
          <div key={section.label}>
            <p className={`section-label px-3 mb-1.5 ${collapsed ? 'hidden' : ''}`}>{section.label}</p>
            <div className="space-y-0.5">
              {section.items.map(item => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : ''}`} />
                    {!collapsed && <span className="whitespace-nowrap text-xs">{getNavLabel(item.label)}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Season + Logout */}
      {!collapsed && (
        <div className="px-4 pb-3 space-y-2">
          <div className="px-3 py-2.5 rounded-lg bg-primary/5 border border-primary/10">
            <div className="flex items-center gap-2 mb-1">
              <span className="pulse-dot" />
              <span className="text-[10px] font-semibold text-primary">Kharif 2025</span>
            </div>
            <p className="text-[10px] text-muted-foreground">PoC District: Anantapur</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors"
          >
            <LogOut className="w-4 h-4" /> {t('common.logout')}
          </button>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex items-center justify-center py-3 border-t border-border/50 text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-lg bg-card border border-border/60 flex items-center justify-center shadow-md"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-[260px] bg-card border-r border-border/50 z-50 shadow-xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <aside className={`hidden lg:flex flex-col shrink-0 border-r border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 ${
        collapsed ? 'w-[68px]' : 'w-[250px]'
      }`}>
        {sidebarContent}
      </aside>
    </>
  );
};

export default AppSidebar;
