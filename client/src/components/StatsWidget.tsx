import { useStats } from "@/hooks/useStats";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  icon: string;
  value: number;
  label: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  color?: string;
  testId: string;
}

function StatCard({ icon, value, label, change, changeType = 'neutral', color = 'text-primary', testId }: StatCardProps) {
  return (
    <div className="stats-widget floating-card p-8 text-center group">
      <div className="text-6xl mb-4 filter drop-shadow-lg">{icon}</div>
      <div className={`text-4xl font-bold animate-counter ${color} mb-3`} data-testid={testId}>
        {value.toLocaleString()}
      </div>
      <div className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">{label}</div>
      {change && (
        <div className={`text-xs flex items-center justify-center gap-2 px-3 py-1 rounded-full backdrop-blur-sm ${
          changeType === 'up' ? 'text-green-600 bg-green-100/20' : 
          changeType === 'down' ? 'text-red-600 bg-red-100/20' : 
          'text-muted-foreground bg-gray-100/20'
        }`}>
          {changeType === 'up' && <TrendingUp className="h-3 w-3" />}
          {changeType === 'down' && <TrendingDown className="h-3 w-3" />}
          {change}
        </div>
      )}
    </div>
  );
}

export default function StatsWidget() {
  const { data: stats, isLoading } = useStats();

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="floating-card p-8 text-center">
            <div className="animate-pulse">
              <div className="h-12 w-12 bg-muted rounded-full mx-auto mb-4"></div>
              <div className="h-10 bg-muted rounded mb-3"></div>
              <div className="h-4 bg-muted rounded mb-4"></div>
              <div className="h-3 bg-muted rounded w-20 mx-auto"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Unable to load crime statistics</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      <StatCard
        icon="🚨"
        value={stats.activeThreats}
        label="Active Threats"
        change="↑ 12% from yesterday"
        changeType="up"
        color="text-destructive"
        testId="stat-active-threats"
      />
      <StatCard
        icon="⚖️"
        value={stats.activeWarrants}
        label="Active Warrants"
        change="↑ 5% from yesterday"
        changeType="up"
        color="text-orange-600"
        testId="stat-active-warrants"
      />
      <StatCard
        icon="👤"
        value={stats.sexOffenders}
        label="Registered Sex Offenders"
        change="Updated hourly"
        changeType="neutral"
        color="text-purple-600"
        testId="stat-sex-offenders"
      />
      <StatCard
        icon="🔍"
        value={stats.searchesToday}
        label="Searches Today"
        change="↑ 18% from yesterday"
        changeType="up"
        color="text-accent"
        testId="stat-searches-today"
      />
    </div>
  );
}
