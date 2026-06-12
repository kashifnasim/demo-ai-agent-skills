import type { User } from './UserTable';

type UserSummaryCardsProps = {
  users: User[];
};

function UserSummaryCards({ users }: UserSummaryCardsProps) {
  const activeCount = users.filter((user) => user.accountStatus === 'Active').length;
  const pendingRenewalCount = users.filter((user) => user.accountStatus === 'Pending Renewal').length;
  const totalSeats = users.reduce((sum, user) => sum + user.teamSeats, 0);
  const summaries = [
    { label: 'Total', value: users.length, detail: 'Portal users' },
    { label: 'Active', value: activeCount, detail: 'Accounts in good standing' },
    { label: 'Pending', value: pendingRenewalCount, detail: `${totalSeats} seats managed` },
  ];

  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {summaries.map((summary) => (
        <div key={summary.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <dt className="text-sm font-medium text-slate-600">{summary.label}</dt>
          <dd className="mt-2 text-3xl font-bold text-slate-950">{summary.value}</dd>
          <p className="mt-2 text-sm text-slate-500">{summary.detail}</p>
        </div>
      ))}
    </dl>
  );
}

export default UserSummaryCards;
