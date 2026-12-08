import { MOCK_ACTIVITY } from "@/data/mock-data";
import { ActivityItem } from "@/types/teamflow";

export async function getRecentActivityServer(): Promise<ActivityItem[]> {
  return MOCK_ACTIVITY;
}