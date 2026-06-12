import type { ReactNode } from 'react';

type PortalShellProps = {
  children: ReactNode;
  user: {
    id: string;
    name: string;
    role: string;
    company: string;
    plan: string;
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
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-lg bg-slate-950 px-6 py-6 text-white shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-teal-200">User Portal</p>
              <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{user.name}</h1>
              <p className="mt-1 text-sm text-slate-300">
                {user.role} at {user.company}
              </p>
              <nav className="mt-5 flex flex-wrap gap-2" aria-label="User portal navigation">
                {navItems.map((item) => {
                  const isActive = item.page === activePage;
                  const href = item.page === 'overview' ? `/user/${user.id}` : item.href;

                  return (
                    <a
                      key={item.page}
                      href={href}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-sm'
                          : 'bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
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

        {children}
      </div>
    </main>
  );
}

export default PortalShell;
