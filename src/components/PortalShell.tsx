import type { ReactNode } from 'react';

type PortalShellProps = {
  children: ReactNode;
  user: {
    id: string;
    name: string;
    role: string;
    company: string;
    accountStatus: string;
    plan: string;
    location: string;
    teamSeats: number;
    openTickets: number;
  };
  activePage: 'users' | 'overview' | 'employees';
};

const navItems = [
  { label: 'Users', href: '/', page: 'users' },
  { label: 'Overview', href: '', page: 'overview' },
  { label: 'Employees', href: '/user/employees', page: 'employees' },
] as const;

function PortalShell({ children, user, activePage }: PortalShellProps) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-200/70">
          <div className="border-b border-slate-200 bg-slate-950 px-5 py-3">
            <nav className="flex flex-wrap gap-2" aria-label="User portal navigation">
              {navItems.map((item) => {
                const isActive = item.page === activePage;
                const href = item.page === 'overview' ? `/user/${user.id}` : item.href;

                return (
                  <a
                    key={item.page}
                    href={href}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
          <div className="flex flex-col justify-between gap-6 px-6 py-6 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-semibold text-teal-700">User Portal</p>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {user.accountStatus}
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">{user.name}</h1>
              <p className="mt-2 text-sm text-slate-600">
                {user.role} at {user.company}
              </p>
              <p className="mt-1 text-sm text-slate-500">{user.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Plan</p>
                <p className="mt-1 font-semibold text-slate-950">{user.plan}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Seats</p>
                <p className="mt-1 font-semibold text-slate-950">{user.teamSeats}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Tickets</p>
                <p className="mt-1 font-semibold text-slate-950">{user.openTickets} open</p>
              </div>
            </div>
          </div>
        </header>

        {children}
      </div>
    </main>
  );
}

export default PortalShell;
