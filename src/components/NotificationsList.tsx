import DashboardCard from './DashboardCard';

export type NotificationItem = {
  id: number;
  message: string;
  level: string;
  date: string;
};

type NotificationsListProps = {
  notifications: NotificationItem[];
};

const levelStyles: Record<string, string> = {
  Info: 'bg-blue-100 text-blue-800',
  Success: 'bg-emerald-100 text-emerald-800',
  Warning: 'bg-amber-100 text-amber-800',
};

function NotificationsList({ notifications }: NotificationsListProps) {
  return (
    <DashboardCard title="Notifications" eyebrow="Updates">
      <div className="space-y-3">
        {notifications.map((notification) => (
          <article key={notification.id} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  levelStyles[notification.level] ?? 'bg-slate-100 text-slate-700'
                }`}
              >
                {notification.level}
              </span>
              <span className="text-xs font-medium text-slate-500">{notification.date}</span>
            </div>
            <p className="text-sm leading-6 text-slate-700">{notification.message}</p>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

export default NotificationsList;
