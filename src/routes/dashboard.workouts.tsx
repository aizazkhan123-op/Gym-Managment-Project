import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/workouts")({ component: WorkoutsPage });

const week = [
  {
    day: "Monday",
    focus: "Chest & Triceps",
    exercises: [
      "Bench Press 4×8",
      "Incline DB Press 3×10",
      "Cable Fly 3×12",
      "Triceps Pushdown 3×12",
    ],
  },
  {
    day: "Tuesday",
    focus: "Back & Biceps",
    exercises: ["Deadlift 4×5", "Pull-ups 3×8", "Barbell Row 3×10", "Curls 3×12"],
  },
  {
    day: "Wednesday",
    focus: "Rest / Mobility",
    exercises: ["Foam roll", "20 min walk", "Stretching"],
  },
  {
    day: "Thursday",
    focus: "Legs",
    exercises: ["Squat 5×5", "Romanian Deadlift 3×8", "Leg Press 3×12", "Calf Raise 4×15"],
  },
  {
    day: "Friday",
    focus: "Shoulders",
    exercises: ["OHP 4×6", "Lateral Raise 4×12", "Rear Delt Fly 3×15", "Shrugs 3×12"],
  },
  {
    day: "Saturday",
    focus: "Conditioning",
    exercises: ["Sled push 6×30m", "KB Swings 5×20", "Row 500m × 5"],
  },
  { day: "Sunday", focus: "Rest", exercises: ["Active recovery"] },
];

function WorkoutsPage() {
  return (
    <div className="space-y-6 max-w-6xl">
      <h2 className="text-2xl font-bold">Weekly workout schedule</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {week.map((w) => (
          <div
            key={w.day}
            className="rounded-2xl border border-border bg-card p-5 hover:border-neon/40 transition"
          >
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{w.day}</div>
            <div className="mt-1 font-bold text-lg text-neon">{w.focus}</div>
            <ul className="mt-3 space-y-1.5 text-sm">
              {w.exercises.map((e) => (
                <li key={e} className="flex gap-2">
                  <span className="text-neon">•</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
