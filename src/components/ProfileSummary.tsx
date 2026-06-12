import DashboardCard from './DashboardCard';

export type UserProfile = {
  name: string;
  role: string;
  email: string;
  company: string;
  location: string;
  memberSince: string;
};

type ProfileSummaryProps = {
  user: UserProfile;
};

function ProfileSummary({ user }: ProfileSummaryProps) {
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <DashboardCard title="Profile Summary" eyebrow="Customer">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-xl font-bold text-white shadow-sm">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-semibold text-slate-950">{user.name}</p>
          <p className="text-sm text-slate-600">{user.role}</p>
          <dl className="mt-5 grid gap-3 text-sm">
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Email</dt>
              <dd className="mt-1 font-medium text-slate-800">{user.email}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Company</dt>
              <dd className="mt-1 font-medium text-slate-800">{user.company}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Location</dt>
              <dd className="mt-1 font-medium text-slate-800">
                {user.location} · Member since {user.memberSince}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </DashboardCard>
  );
}

export default ProfileSummary;
