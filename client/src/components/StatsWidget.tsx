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
    <Card className="glass-card hover-lift stats-glow">
      <CardContent className="p-6 text-center">
        <div className="text-4xl mb-2">{icon}</div>
        <div className={`text-3xl font-bold animate-counter ${color}`} data-testid={testId}>
          {value.toLocaleString()}
        </div>
        <div className="text-sm font-medium text-muted-foreground">{label}</div>
        {change && (
          <div className={`text-xs mt-1 flex items-center justify-center gap-1 ${
            changeType === 'up' ? 'text-accent' : 
            changeType === 'down' ? 'text-destructive' : 
            'text-muted-foreground'
          }`}>
            {changeType === 'up' && <TrendingUp className="h-3 w-3" />}
            {changeType === 'down' && <TrendingDown className="h-3 w-3" />}
            {change}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function StatsWidget() {
  const { data: stats, isLoading } = useStats();

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="animate-pulse">
                <div className="h-8 w-8 bg-muted rounded mx-auto mb-2"></div>
                <div className="h-8 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded"></div>
              </div>
            </CardContent>
          </Card>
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
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
