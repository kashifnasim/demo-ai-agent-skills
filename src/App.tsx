import PortalShell from './components/PortalShell';
import type { User } from './components/UserTable';
import users from './data/users.json';
import EmployeesView from './pages/EmployeesView';
import UserPortal from './pages/UserPortal';
import UsersView from './pages/UsersView';

const portalUsers = users as User[];
const fallbackUser = portalUsers[0];

function App() {
  const path = window.location.pathname;
  const isEmployeesPage = path === '/user/employees';
  const userId = path.startsWith('/user/') && !isEmployeesPage ? path.replace('/user/', '') : undefined;
  const selectedUser = portalUsers.find((user) => user.id === userId) ?? fallbackUser;
  const activePage = path === '/' ? 'users' : isEmployeesPage ? 'employees' : 'overview';

  return (
    <PortalShell user={selectedUser} activePage={activePage}>
      {path === '/' ? <UsersView /> : isEmployeesPage ? <EmployeesView /> : <UserPortal user={selectedUser} />}
    </PortalShell>
  );
}

export default App;
