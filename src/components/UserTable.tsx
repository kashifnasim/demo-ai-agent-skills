import { useMemo, useState } from 'react';
import DashboardCard from './DashboardCard';

export type UserStatus = 'Active' | 'Pending Renewal' | 'Trial';

export type User = {
  id: string;
  name: string;
  role: string;
  email: string;
  company: string;
  location: string;
  memberSince: string;
  accountStatus: UserStatus;
  plan: string;
  renewalDate: string;
  monthlySpend: string;
  openTickets: number;
  teamSeats: number;
};

type SortableColumn = 'name' | 'company' | 'plan' | 'location' | 'accountStatus' | 'openTickets';
type SortDirection = 'asc' | 'desc';

type UserTableProps = {
  users: User[];
  error?: string;
  isLoading?: boolean;
};

const columns: { key: SortableColumn; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'company', label: 'Company' },
  { key: 'plan', label: 'Plan' },
  { key: 'location', label: 'Location' },
  { key: 'accountStatus', label: 'Status' },
  { key: 'openTickets', label: 'Tickets' },
];

const statusStyles: Record<UserStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-800',
  'Pending Renewal': 'bg-amber-100 text-amber-800',
  Trial: 'bg-sky-100 text-sky-800',
};

function UserTable({ users, error, isLoading = false }: UserTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState<SortableColumn>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const visibleUsers = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredUsers = normalizedSearch
      ? users.filter((user) =>
          [
            user.name,
            user.role,
            user.email,
            user.company,
            user.location,
            user.accountStatus,
            user.plan,
            String(user.openTickets),
          ]
            .join(' ')
            .toLowerCase()
            .includes(normalizedSearch),
        )
      : users;

    return [...filteredUsers].sort((first, second) => {
      const firstValue = first[sortColumn];
      const secondValue = second[sortColumn];
      const result =
        typeof firstValue === 'number' && typeof secondValue === 'number'
          ? firstValue - secondValue
          : String(firstValue).localeCompare(String(secondValue));

      return sortDirection === 'asc' ? result : -result;
    });
  }, [users, searchTerm, sortColumn, sortDirection]);

  const handleSort = (column: SortableColumn) => {
    if (column === sortColumn) {
      setSortDirection((currentDirection) => (currentDirection === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortColumn(column);
    setSortDirection('asc');
  };

  return (
    <DashboardCard title="User Directory" eyebrow="Customers">
      <div className="mb-4">
        <label htmlFor="user-search" className="text-sm font-medium text-slate-700">
          Search users
        </label>
        <input
          id="user-search"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by name, email, company, plan, status, or location"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>

      {isLoading ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm font-medium text-slate-600">
          Loading users...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-8 text-center text-sm font-medium text-rose-800">
          {error}
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm font-medium text-slate-600">
          No users have been added yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  {columns.map((column) => {
                    const isSorted = column.key === sortColumn;

                    return (
                      <th key={column.key} scope="col" className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => handleSort(column.key)}
                          className="flex items-center gap-2 font-semibold text-slate-600 hover:text-slate-950"
                        >
                          {column.label}
                          <span className="text-[10px] text-slate-400">
                            {isSorted ? (sortDirection === 'asc' ? 'Asc' : 'Desc') : 'Sort'}
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {visibleUsers.length > 0 ? (
                  visibleUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-4 py-3">
                        <a href={`/user/${user.id}`} className="font-semibold text-teal-700 hover:text-teal-900">
                          {user.name}
                        </a>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{user.company}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{user.plan}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{user.location}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[user.accountStatus]}`}>
                          {user.accountStatus}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-950">{user.openTickets}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="px-4 py-8 text-center font-medium text-slate-600">
                      No users match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardCard>
  );
}

export default UserTable;
