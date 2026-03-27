import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import AppLayout from "@/components/layout/AppLayout";
import Login from "./pages/Login";

// Admin pages
import AdminOverview from "./pages/admin/AdminOverview";
import DistrictAnalytics from "./pages/admin/DistrictAnalytics";
import ModelPerformance from "./pages/admin/ModelPerformance";
import UserManagement from "./pages/admin/UserManagement";
import DataManagement from "./pages/admin/DataManagement";
import DataSources from "./pages/admin/DataSources";

// District pages
import DistrictOverview from "./pages/district/DistrictOverview";
import DistrictSuitability from "./pages/district/DistrictSuitability";
import DistrictReports from "./pages/district/DistrictReports";

// Mandal pages
import MandalOverview from "./pages/mandal/MandalOverview";
import MandalAdvisories from "./pages/mandal/MandalAdvisories";
import GroundValidation from "./pages/mandal/GroundValidation";

// Farmer pages
import MyFarm from "./pages/farmer/MyFarm";
import Recommendations from "./pages/farmer/Recommendations";
import WeatherInfo from "./pages/farmer/WeatherInfo";
import MarketPrices from "./pages/farmer/MarketPrices";
import FarmerMessages from "./pages/farmer/FarmerMessages";

// Shared pages
import CropClassification from "./pages/CropClassification";
import SuitabilityAnalysis from "./pages/SuitabilityAnalysis";
import FarmerAdvisories from "./pages/FarmerAdvisories";
import SchemeMonitoring from "./pages/SchemeMonitoring";
import CropMap from "./components/dashboard/CropMap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const RoleHomePage = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  switch (user.role) {
    case 'admin': return <AdminOverview />;
    case 'district': return <DistrictOverview />;
    case 'mandal': return <MandalOverview />;
    case 'farmer': return <MyFarm />;
    default: return <AdminOverview />;
  }
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<AppLayout><RoleHomePage /></AppLayout>} />

            {/* Admin routes */}
            <Route path="/admin/district-analytics" element={<AppLayout><DistrictAnalytics /></AppLayout>} />
            <Route path="/admin/model-performance" element={<AppLayout><ModelPerformance /></AppLayout>} />
            <Route path="/admin/users" element={<AppLayout><UserManagement /></AppLayout>} />
            <Route path="/admin/data" element={<AppLayout><DataManagement /></AppLayout>} />
            <Route path="/admin/data-sources" element={<AppLayout><DataSources /></AppLayout>} />

            {/* District routes */}
            <Route path="/district/crop-map" element={<AppLayout><CropMap /></AppLayout>} />
            <Route path="/district/suitability" element={<AppLayout><DistrictSuitability /></AppLayout>} />
            <Route path="/district/reports" element={<AppLayout><DistrictReports /></AppLayout>} />

            {/* Mandal routes */}
            <Route path="/mandal/village-map" element={<AppLayout><CropMap /></AppLayout>} />
            <Route path="/mandal/advisories" element={<AppLayout><MandalAdvisories /></AppLayout>} />
            <Route path="/mandal/validation" element={<AppLayout><GroundValidation /></AppLayout>} />

            {/* Farmer routes */}
            <Route path="/farmer/recommendations" element={<AppLayout><Recommendations /></AppLayout>} />
            <Route path="/farmer/weather" element={<AppLayout><WeatherInfo /></AppLayout>} />
            <Route path="/farmer/market" element={<AppLayout><MarketPrices /></AppLayout>} />
            <Route path="/farmer/messages" element={<AppLayout><FarmerMessages /></AppLayout>} />

            {/* Shared routes */}
            <Route path="/classification" element={<AppLayout><CropClassification /></AppLayout>} />
            <Route path="/suitability" element={<AppLayout><SuitabilityAnalysis /></AppLayout>} />
            <Route path="/advisories" element={<AppLayout><FarmerAdvisories /></AppLayout>} />
            <Route path="/schemes" element={<AppLayout><SchemeMonitoring /></AppLayout>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
