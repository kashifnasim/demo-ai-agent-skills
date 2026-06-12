import { useMemo, useState } from 'react';
import DashboardCard from './DashboardCard';

export type EmployeeStatus = 'Active' | 'On Leave';

export type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: EmployeeStatus;
};

type SortableColumn = 'name' | 'email' | 'role' | 'department' | 'status';
type SortDirection = 'asc' | 'desc';

type EmployeeTableProps = {
  employees: Employee[];
  error?: string;
  isLoading?: boolean;
};

const columns: { key: SortableColumn; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'department', label: 'Department' },
  { key: 'status', label: 'Status' },
];

const statusStyles: Record<EmployeeStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-800',
  'On Leave': 'bg-amber-100 text-amber-800',
};

function EmployeeTable({ employees, error, isLoading = false }: EmployeeTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState<SortableColumn>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const visibleEmployees = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredEmployees = normalizedSearch
      ? employees.filter((employee) =>
          [employee.name, employee.email, employee.role, employee.department, employee.status]
            .join(' ')
            .toLowerCase()
            .includes(normalizedSearch),
        )
      : employees;

    return [...filteredEmployees].sort((first, second) => {
      const firstValue = first[sortColumn].toLowerCase();
      const secondValue = second[sortColumn].toLowerCase();
      const result = firstValue.localeCompare(secondValue);

      return sortDirection === 'asc' ? result : -result;
    });
  }, [employees, searchTerm, sortColumn, sortDirection]);

  const handleSort = (column: SortableColumn) => {
    if (column === sortColumn) {
      setSortDirection((currentDirection) => (currentDirection === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortColumn(column);
    setSortDirection('asc');
  };

  return (
    <DashboardCard title="Employee Directory" eyebrow="Team">
      <div className="mb-4">
        <label htmlFor="employee-search" className="text-sm font-medium text-slate-700">
          Search employees
        </label>
        <input
          id="employee-search"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by name, email, role, department, or status"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>

      {isLoading ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm font-medium text-slate-600">
          Loading employees...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-8 text-center text-sm font-medium text-rose-800">
          {error}
        </div>
      ) : employees.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm font-medium text-slate-600">
          No employees have been added yet.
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
                {visibleEmployees.length > 0 ? (
                  visibleEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-950">{employee.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{employee.email}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{employee.role}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{employee.department}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[employee.status]}`}>
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="px-4 py-8 text-center font-medium text-slate-600">
                      No employees match your search.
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

export default EmployeeTable;
