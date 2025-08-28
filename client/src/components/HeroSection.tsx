import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import { useStats } from "@/hooks/useStats";

export default function HeroSection() {
  const { data: stats } = useStats();

  return (
    <section className="pt-16 min-h-screen flex items-center hero-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center text-white fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Advanced Identity Management for{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Threats & Victims
            </span>
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
            The Trust Layer™ - Empowering law enforcement and families with real-time identity verification, 
            threat detection, and victim protection services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-white text-primary hover:bg-gray-50 font-semibold hover-lift"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-semibold"
              data-testid="button-start-trial"
            >
              Start Free Trial
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold" data-testid="stat-agencies">500+</div>
              <div className="text-white/80">Law Enforcement Agencies</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-searches">{stats?.searchesToday?.toLocaleString() || '2.3M'}</div>
              <div className="text-white/80">Daily Searches</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-threats">{stats?.activeThreats || '15K'}</div>
              <div className="text-white/80">Threats Identified</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-uptime">99.9%</div>
              <div className="text-white/80">System Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
