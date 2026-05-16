import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/diet")({ component: DietPage });

const meals = [
  {
    time: "Breakfast",
    items: ["4 egg whites + 2 whole eggs", "1 cup oats with berries", "Black coffee"],
    cal: 520,
  },
  { time: "Snack", items: ["Greek yogurt", "Almonds (30g)"], cal: 280 },
  {
    time: "Lunch",
    items: ["Grilled chicken 200g", "Brown rice 1 cup", "Salad + olive oil"],
    cal: 680,
  },
  { time: "Pre-workout", items: ["Banana", "Whey protein 1 scoop"], cal: 230 },
  { time: "Dinner", items: ["Salmon 180g", "Sweet potato", "Steamed broccoli"], cal: 620 },
];

function DietPage() {
  const total = meals.reduce((s, m) => s + m.cal, 0);
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-bold">Diet plan</h2>
        <div className="text-sm">
          Daily total: <span className="text-neon font-bold">{total} kcal</span>
        </div>
      </div>
      <div className="space-y-3">
        {meals.map((m) => (
          <div
            key={m.time}
            className="rounded-2xl border border-border bg-card p-5 flex items-start justify-between gap-4"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-neon">{m.time}</div>
              <ul className="mt-2 text-sm space-y-1">
                {m.items.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{m.cal}</div>
              <div className="text-xs text-muted-foreground">kcal</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
