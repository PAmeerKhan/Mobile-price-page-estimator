"use client";

interface Props {
  tips: string[];
  hindiLabels: boolean;
}

export function InsightsCard({ tips, hindiLabels }: Props) {
  return (
    <section className="card">
      <h2 className="section-title">
        {hindiLabels ? "स्मार्ट सुझाव" : "Smart Insights"}
      </h2>
      <ul className="space-y-2">
        {tips.map((tip, i) => (
          <li
            key={i}
            className="flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:bg-amber-950/30 dark:text-amber-100"
          >
            <span>💡</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
