import { useQuery } from "@tanstack/react-query";
import { fetchMatches } from "../api/client";
import { config } from "../config";

export function useMatches() {
  return useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    refetchInterval: config.pollingInterval,
    refetchIntervalInBackground: true,
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
