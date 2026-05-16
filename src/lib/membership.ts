export const PLANS = [
  {
    id: "1m",
    name: "Starter",
    duration: "1 Month",
    price: 29,
    features: ["Full gym access", "Locker room", "Free WiFi", "1 trainer session"],
    popular: false,
  },
  {
    id: "6m",
    name: "Athlete",
    duration: "6 Months",
    price: 149,
    features: [
      "Everything in Starter",
      "Group classes",
      "Diet plan",
      "5 PT sessions",
      "Sauna access",
    ],
    popular: true,
  },
  {
    id: "12m",
    name: "Elite",
    duration: "12 Months",
    price: 269,
    features: [
      "Everything in Athlete",
      "Unlimited PT",
      "Massage therapy",
      "Nutrition coach",
      "Guest passes",
    ],
    popular: false,
  },
] as const;

export function daysBetween(a: Date | string, b: Date | string) {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.max(0, Math.ceil(ms / 86400000));
}

export function formatDate(d: Date | string) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
