import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import { useStats } from "@/hooks/useStats";

export default function HeroSection() {
  const { data: stats } = useStats();

  return (
    <section className="pt-24 min-h-screen flex items-center hero-gradient relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animation-delay-2s animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-2xl animation-delay-4s animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="max-w-6xl mx-auto text-center text-white fade-in">
          {/* Premium Badge */}
          <div className="inline-flex items-center px-6 py-3 mb-8 glass-card rounded-full">
            <span className="text-sm font-semibold text-white/90">🚀 Trusted by 500+ Law Enforcement Agencies</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Advanced Identity Management for{' '}
            <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Threats & Victims
            </span>
          </h1>
          <p className="text-2xl sm:text-3xl mb-12 text-white/90 leading-relaxed max-w-4xl mx-auto font-light">
            The Trust Layer™ - Empowering law enforcement and families with real-time identity verification, 
            threat detection, and victim protection services.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="w-full sm:w-auto premium-button px-8 py-4 text-lg font-semibold shadow-2xl"
              data-testid="button-watch-demo"
            >
              <Play className="mr-3 h-6 w-6" />
              Watch Demo
            </Button>
            <Button 
              size="lg" 
              className="w-full sm:w-auto morphism-hover bg-white/20 border-2 border-white/30 text-white backdrop-blur-sm font-semibold px-8 py-4 text-lg rounded-2xl"
              data-testid="button-start-trial"
            >
              Start Free Trial
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>
          
          {/* Trust Indicators - Floating Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="floating-card p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2" data-testid="stat-agencies">500+</div>
              <div className="text-white/80 text-sm font-medium">Law Enforcement Agencies</div>
            </div>
            <div className="floating-card p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2" data-testid="stat-searches">{stats?.searchesToday?.toLocaleString() || '2.3M'}</div>
              <div className="text-white/80 text-sm font-medium">Daily Searches</div>
            </div>
            <div className="floating-card p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2" data-testid="stat-threats">{stats?.activeThreats || '15K'}</div>
              <div className="text-white/80 text-sm font-medium">Threats Identified</div>
            </div>
            <div className="floating-card p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2" data-testid="stat-uptime">99.9%</div>
              <div className="text-white/80 text-sm font-medium">System Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
