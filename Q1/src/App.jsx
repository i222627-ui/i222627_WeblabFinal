import { DashboardProvider } from './context/DashboardContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <DashboardProvider>
      <AppRoutes />
    </DashboardProvider>
  );
}
