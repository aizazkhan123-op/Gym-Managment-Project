import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/payments")({ component: PaymentsPage });

const txns = [
  { id: "TX-1042", date: "May 1, 2026", amount: 149, plan: "Athlete (6mo)", status: "Approved" },
  { id: "TX-0987", date: "Nov 1, 2025", amount: 29, plan: "Starter (1mo)", status: "Approved" },
  { id: "TX-0901", date: "Oct 1, 2025", amount: 29, plan: "Starter (1mo)", status: "Approved" },
];

function PaymentsPage() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="space-y-6 max-w-6xl">
      <h2 className="text-2xl font-bold">Payments</h2>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-semibold flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-neon" /> Pay & upload receipt
          </h3>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {["Card", "UPI", "Bank"].map((m, i) => (
              <button
                key={m}
                className={`rounded-xl border p-3 text-sm ${i === 0 ? "border-neon bg-neon/10 text-neon" : "border-border hover:border-neon/40"}`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            <Input placeholder="Card number" />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="MM/YY" />
              <Input placeholder="CVV" />
            </div>
            <label className="flex items-center justify-between rounded-xl border border-dashed border-border bg-background/50 p-4 cursor-pointer hover:border-neon/60">
              <span className="text-sm text-muted-foreground flex items-center gap-2">
                <Upload className="h-4 w-4" />
                {file ? file.name : "Upload payment screenshot"}
              </span>
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <Button
              onClick={() => toast.success("Payment submitted for review")}
              className="w-full bg-gradient-primary text-primary-foreground shadow-neon"
            >
              Submit payment
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-semibold">Transaction history</h3>
          <div className="mt-4 divide-y divide-border">
            {txns.map((t) => (
              <div key={t.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{t.plan}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.id} • {t.date}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">${t.amount}</div>
                  <div className="text-xs text-neon">{t.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
