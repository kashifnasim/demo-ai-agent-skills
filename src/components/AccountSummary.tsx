import DashboardCard from './DashboardCard';

export type AccountSummaryData = {
  accountStatus: string;
  plan: string;
  renewalDate: string;
  monthlySpend: string;
  openTickets: number;
  teamSeats: number;
};

type AccountSummaryProps = {
  account: AccountSummaryData;
};

const metrics = [
  ['Plan', 'plan'],
  ['Monthly spend', 'monthlySpend'],
  ['Team seats', 'teamSeats'],
  ['Open tickets', 'openTickets'],
] as const;

const statusStyles: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  'Pending Renewal': 'bg-amber-50 text-amber-700 ring-amber-100',
  Trial: 'bg-sky-50 text-sky-700 ring-sky-100',
};

function AccountSummary({ account }: AccountSummaryProps) {
  return (
    <DashboardCard title="Account Summary" eyebrow="Subscription">
      <div className="mb-4 flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Status</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">{account.accountStatus}</p>
        </div>
        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
            statusStyles[account.accountStatus] ?? 'bg-slate-100 text-slate-700 ring-slate-200'
          }`}
        >
          Renews {account.renewalDate}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-3">
        {metrics.map(([label, key]) => (
          <div key={key} className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm shadow-slate-100">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-2 text-sm font-semibold text-slate-950">{account[key]}</dd>
          </div>
        ))}
      </dl>
    </DashboardCard>
  );
}

export default AccountSummary;
