import PortalShell from './components/PortalShell';
import users from './data/users.json';
import EmployeesView from './pages/EmployeesView';
import UserPortal from './pages/UserPortal';

const currentUser = users[0];

function App() {
  const path = window.location.pathname;
  const isEmployeesPage = path === '/user/employees';

  return (
    <PortalShell user={currentUser} activePage={isEmployeesPage ? 'employees' : 'overview'}>
      {isEmployeesPage ? <EmployeesView /> : <UserPortal />}
    </PortalShell>
  );
}

export default App;
