import AccountSummary from '../components/AccountSummary';
import NotificationsList from '../components/NotificationsList';
import ProfileSummary from '../components/ProfileSummary';
import RecentActivity from '../components/RecentActivity';
import SupportTickets from '../components/SupportTickets';
import activity from '../data/activity.json';
import notifications from '../data/notifications.json';
import tickets from '../data/tickets.json';
import user from '../data/user.json';

function UserPortal() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-lg bg-slate-950 px-6 py-6 text-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-teal-200">User Portal</p>
              <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{user.name}</h1>
              <p className="mt-1 text-sm text-slate-300">
                {user.role} at {user.company}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <p className="text-xs text-slate-300">Plan</p>
                <p className="font-semibold">{user.plan}</p>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <p className="text-xs text-slate-300">Seats</p>
                <p className="font-semibold">{user.teamSeats}</p>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <p className="text-xs text-slate-300">Tickets</p>
                <p className="font-semibold">{user.openTickets} open</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <ProfileSummary user={user} />
          <AccountSummary account={user} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <RecentActivity activity={activity} />
          <NotificationsList notifications={notifications} />
        </div>

        <SupportTickets tickets={tickets} />
      </div>
    </main>
  );
}

export default UserPortal;
