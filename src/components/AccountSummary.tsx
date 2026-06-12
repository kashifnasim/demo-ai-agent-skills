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

function AccountSummary({ account }: AccountSummaryProps) {
  return (
    <DashboardCard title="Account Summary" eyebrow="Subscription">
      <div className="mb-4 flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-slate-600">Status</p>
          <p className="font-semibold text-slate-950">{account.accountStatus}</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          Renews {account.renewalDate}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-3">
        {metrics.map(([label, key]) => (
          <div key={key} className="rounded-lg border border-slate-200 px-3 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-950">{account[key]}</dd>
          </div>
        ))}
      </dl>
    </DashboardCard>
  );
}

export default AccountSummary;
