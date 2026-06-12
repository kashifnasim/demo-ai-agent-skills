import type { ReactNode } from 'react';

type DashboardCardProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

function DashboardCard({ title, eyebrow, children }: DashboardCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{eyebrow}</p>
        ) : null}
        <h2 className="text-base font-semibold text-slate-950">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default DashboardCard;
