import DashboardCard from './DashboardCard';

export type ActivityItem = {
  id: number;
  title: string;
  description: string;
  time: string;
  type: string;
};

type RecentActivityProps = {
  activity: ActivityItem[];
};

function RecentActivity({ activity }: RecentActivityProps) {
  return (
    <DashboardCard title="Recent Activity" eyebrow="Timeline">
      <div className="relative space-y-5 before:absolute before:left-[5px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-200">
        {activity.map((item) => (
          <article key={item.id} className="relative flex gap-4">
            <div className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-white bg-teal-700 shadow-sm ring-2 ring-teal-100" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-sm font-semibold text-slate-950">{item.title}</h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                  {item.type}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{item.time}</p>
            </div>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

export default RecentActivity;
