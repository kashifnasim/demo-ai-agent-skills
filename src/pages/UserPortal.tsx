import AccountSummary from '../components/AccountSummary';
import NotificationsList from '../components/NotificationsList';
import ProfileSummary from '../components/ProfileSummary';
import RecentActivity from '../components/RecentActivity';
import SupportTickets from '../components/SupportTickets';
import activity from '../data/activity.json';
import notifications from '../data/notifications.json';
import tickets from '../data/tickets.json';
import users from '../data/users.json';

const user = users[0];

function UserPortal() {
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <ProfileSummary user={user} />
        <AccountSummary account={user} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <RecentActivity activity={activity} />
        <NotificationsList notifications={notifications} />
      </div>

      <SupportTickets tickets={tickets} />
    </>
  );
}

export default UserPortal;
