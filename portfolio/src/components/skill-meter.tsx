"use client";

import { motion } from "framer-motion";

type SkillMeterProps = {
  name: string;
  level: number;
  detail: string;
  delay?: number;
};

export function SkillMeter({
  name,
  level,
  detail,
  delay = 0,
}: SkillMeterProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">{name}</p>
          <p className="text-sm text-[var(--muted)]">{detail}</p>
        </div>
        <span className="text-sm font-medium text-[var(--accent-soft)]">{level}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-soft)]">
        <motion.div
          className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-soft))]"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
