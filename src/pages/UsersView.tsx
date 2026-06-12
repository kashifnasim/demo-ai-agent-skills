import { useEffect, useState } from 'react';
import UserSummaryCards from '../components/UserSummaryCards';
import UserTable, { type User } from '../components/UserTable';
import usersData from '../data/users.json';

function UsersView() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    try {
      setUsers(usersData as User[]);
      setError(undefined);
    } catch {
      setError('Users could not be loaded.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <>
      <section>
        <p className="text-sm font-medium text-slate-500">Customer management</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-950">Users</h2>
      </section>

      <UserSummaryCards users={users} />
      <UserTable users={users} error={error} isLoading={isLoading} />
    </>
  );
}

export default UsersView;
