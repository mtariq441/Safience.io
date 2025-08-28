import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useStats() {
  return useQuery({
    queryKey: ['/api/stats'],
    queryFn: api.stats.get,
    refetchInterval: 30000, // Refresh every 30 seconds for real-time feel
  });
}

export function usePartnerStats() {
  return useQuery({
    queryKey: ['/api/partner-stats'],
    queryFn: api.partners.getStats,
  });
}
