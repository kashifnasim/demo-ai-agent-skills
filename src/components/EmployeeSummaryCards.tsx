import type { Employee } from './EmployeeTable';

type EmployeeSummaryCardsProps = {
  employees: Employee[];
  totalSeats: number;
};

function EmployeeSummaryCards({ employees, totalSeats }: EmployeeSummaryCardsProps) {
  const activeCount = employees.filter((employee) => employee.status === 'Active').length;
  const onLeaveCount = employees.filter((employee) => employee.status === 'On Leave').length;
  const openSeats = Math.max(totalSeats - employees.length, 0);
  const summaries = [
    { label: 'Total', value: employees.length, detail: `${openSeats} seats empty` },
    { label: 'Active', value: activeCount, detail: `${totalSeats} seats purchased` },
    { label: 'On Leave', value: onLeaveCount, detail: 'Temporarily away' },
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

export default EmployeeSummaryCards;
