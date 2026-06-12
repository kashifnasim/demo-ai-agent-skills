import PortalShell from './components/PortalShell';
import user from './data/user.json';
import EmployeesView from './pages/EmployeesView';
import UserPortal from './pages/UserPortal';

function App() {
  const path = window.location.pathname;
  const isEmployeesPage = path === '/user/employees';

  return (
    <PortalShell user={user} activePage={isEmployeesPage ? 'employees' : 'overview'}>
      {isEmployeesPage ? <EmployeesView /> : <UserPortal />}
    </PortalShell>
  );
}

export default App;
