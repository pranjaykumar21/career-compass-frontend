import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Candidate Pages
import ResumeUpload from "./pages/candidate/ResumeUpload";
import AIScreening from "./pages/candidate/AIScreening";
import SkillAnalysis from "./pages/candidate/SkillAnalysis";
import CareerMatch from "./pages/candidate/CareerMatch";
import LearningRoadmap from "./pages/candidate/LearningRoadmap";
import CompanyRecommendations from "./pages/candidate/CompanyRecommendations";
import SkillGapDashboard from "./pages/candidate/SkillGapDashboard";

// HR Pages
import HRDashboard from "./pages/hr/HRDashboard";
import CandidatesList from "./pages/hr/CandidatesList";
import CandidateDetail from "./pages/hr/CandidateDetail";
import Analytics from "./pages/hr/Analytics";
import ScreeningFlow from "./pages/hr/ScreeningFlow";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Index />} />
          
          {/* Candidate Routes */}
          <Route path="/candidate/*" element={
            <AppLayout>
              <Routes>
                <Route path="resume" element={<ResumeUpload />} />
                <Route path="screening" element={<AIScreening />} />
                <Route path="skills" element={<SkillAnalysis />} />
                <Route path="skill-gap" element={<SkillGapDashboard />} />
                <Route path="career" element={<CareerMatch />} />
                <Route path="roadmap" element={<LearningRoadmap />} />
                <Route path="companies" element={<CompanyRecommendations />} />
              </Routes>
            </AppLayout>
          } />
          
          {/* HR Routes */}
          <Route path="/hr/*" element={
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<HRDashboard />} />
                <Route path="screening" element={<ScreeningFlow />} />
                <Route path="candidates" element={<CandidatesList />} />
                <Route path="candidates/:id" element={<CandidateDetail />} />
                <Route path="analytics" element={<Analytics />} />
              </Routes>
            </AppLayout>
          } />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
