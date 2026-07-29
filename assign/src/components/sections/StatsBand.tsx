import StatCounter from "@/components/ui/StatCounter";
import { stats } from "@/lib/data";

export default function StatsBand() {
  return (
    <section className="section-wrap py-20">
      <div className="glass-panel grid grid-cols-2 gap-10 p-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <StatCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
}
