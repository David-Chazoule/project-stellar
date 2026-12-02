export type TravelEventType = "captain" | "life" | "both";

export const getTravelEventType = (
  cycleCount: number,
  currentCycle: number,
): TravelEventType => {
  const distributions: Record<number, TravelEventType[]> = {
    1: ["life"],
    2: ["both", "life"],
    3: ["life", "both", "life"],
    4: ["life", "both", "life", "life"],
    5: ["both", "life", "life", "both", "life"],
  };

  return distributions[cycleCount]?.[currentCycle] ?? "both";
};
