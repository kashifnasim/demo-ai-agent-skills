import DashboardCard from './DashboardCard';

export type SupportTicket = {
  id: string;
  subject: string;
  status: string;
  priority: string;
  updatedAt: string;
};

type SupportTicketsProps = {
  tickets: SupportTicket[];
};

const priorityStyles: Record<string, string> = {
  High: 'bg-rose-100 text-rose-800',
  Medium: 'bg-amber-100 text-amber-800',
  Low: 'bg-slate-100 text-slate-700',
};

function SupportTickets({ tickets }: SupportTicketsProps) {
  return (
    <DashboardCard title="Support Tickets" eyebrow="Service">
      <div className="divide-y divide-slate-200">
        {tickets.map((ticket) => (
          <article key={ticket.id} className="py-3 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{ticket.id}</p>
                <h3 className="mt-1 text-sm font-semibold text-slate-950">{ticket.subject}</h3>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  priorityStyles[ticket.priority] ?? 'bg-slate-100 text-slate-700'
                }`}
              >
                {ticket.priority}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
              <span>{ticket.status}</span>
              <span>Updated {ticket.updatedAt}</span>
            </div>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

export default SupportTickets;
