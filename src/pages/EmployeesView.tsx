import { useEffect, useState } from 'react';
import EmployeeSummaryCards from '../components/EmployeeSummaryCards';
import EmployeeTable, { type Employee } from '../components/EmployeeTable';
import employeesData from '../data/employees.json';
import users from '../data/users.json';

const user = users[0];

function EmployeesView() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    try {
      setEmployees(employeesData as Employee[]);
      setError(undefined);
    } catch {
      setError('Employees could not be loaded.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <>
      <section>
        <p className="text-sm font-medium text-slate-500">Team management</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-950">Employees</h2>
      </section>

      <EmployeeSummaryCards employees={employees} totalSeats={user.teamSeats} />
      <EmployeeTable employees={employees} error={error} isLoading={isLoading} />
    </>
  );
}

export default EmployeesView;
