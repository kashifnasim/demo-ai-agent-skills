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
  return (
    <DashboardCard title="Profile Summary" eyebrow="Customer">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-lg font-bold text-white">
          {user.name
            .split(' ')
            .map((part) => part[0])
            .join('')}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-slate-950">{user.name}</p>
          <p className="text-sm text-slate-600">{user.role}</p>
          <p className="mt-3 text-sm text-slate-700">{user.email}</p>
          <p className="text-sm text-slate-700">{user.company}</p>
          <p className="text-sm text-slate-500">
            {user.location} · Member since {user.memberSince}
          </p>
        </div>
      </div>
    </DashboardCard>
  );
}

export default ProfileSummary;
