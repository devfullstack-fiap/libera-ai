import type { ReactElement } from 'react';
import { HomePage } from '../features/home/HomePage/HomePage';
import { LoginPage } from '../features/auth/LoginPage/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage/RegisterPage';
import { SimulationPage } from '../features/simulation/SimulationPage/SimulationPage';
import { RequestPage } from '../features/request/RequestPage/RequestPage'; 
import { TrackingPage } from '../features/tracking/TrackingPage/TrackingPage'; 
import { AnalystPanelPage } from '../features/analyst/AnalystPanelPage/AnalystPanelPage';
import { DashboardPage } from '../features/dashboard/DashboardPage/DashboardPage'; 

export const routes: { path: string; label: string; element: ReactElement }[] = [
  { path: '/', label: 'Início', element: <HomePage /> },
  { path: '/login', label: 'Login', element: <LoginPage /> },
  { path: '/cadastro', label: 'Cadastro', element: <RegisterPage /> },
  { path: '/simulacao', label: 'Simulação', element: <SimulationPage /> },
  { path: '/solicitacao', label: 'Solicitação', element: <RequestPage /> },
  { path: '/acompanhamento', label: 'Acompanhamento', element: <TrackingPage /> },
  { path: '/analista', label: 'Painel do analista', element: <AnalystPanelPage /> },
  { path: '/dashboard', label: 'Dashboard', element: <DashboardPage /> },
];
