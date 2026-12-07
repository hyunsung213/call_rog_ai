export interface ContactAccent {
  badgeClass: string;
  scoreClass: string;
}

const CONTACT_ACCENTS: Record<string, ContactAccent> = {
  아버지: {
    badgeClass: "bg-blue-50 text-blue-600",
    scoreClass: "text-blue-500",
  },
  민수: {
    badgeClass: "bg-amber-50 text-amber-600",
    scoreClass: "text-amber-500",
  },
  지은: {
    badgeClass: "bg-pink-50 text-pink-600",
    scoreClass: "text-pink-500",
  },
};

export function getTemperatureColor(score: number): string {
  const ratio = Math.max(0, Math.min(1, (score - 16.5) / 40));
  const r = Math.round(59 + ratio * (255 - 59));
  const g = Math.round(130 + ratio * (90 - 130));
  const b = Math.round(246 + ratio * (95 - 246));
  return `rgb(${r}, ${g}, ${b})`;
}

export function getContactAccent(
  name: string,
  averageScore = 36.5
): ContactAccent {
  return (
    CONTACT_ACCENTS[name] ?? {
      badgeClass: "bg-[#FF5A5F]/10 text-[#FF5A5F]",
      scoreClass: averageScore > 36.5 ? "text-[#FF5A5F]" : "text-[#3b82f6]",
    }
  );
}
