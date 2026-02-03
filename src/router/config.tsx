
import { lazy } from 'react';
import { RouteObject, Navigate } from 'react-router-dom';

const Layout = lazy(() => import('../components/Layout'));
const Dashboard = lazy(() => import('../pages/dashboard/page'));
const Projects = lazy(() => import('../pages/projects/page'));
const Tasks = lazy(() => import('../pages/tasks/page'));
const Team = lazy(() => import('../pages/team/page'));
const Documents = lazy(() => import('../pages/documents/page'));
const Settings = lazy(() => import('../pages/settings/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'projects',
        element: <Projects />
      },
      {
        path: 'tasks',
        element: <Tasks />
      },
      {
        path: 'team',
        element: <Team />
      },
      {
        path: 'documents',
        element: <Documents />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  },
  {
    path: '/404',
    element: <NotFound />
  },
  {
    path: '*',
    element: <Navigate to="/404" replace />
  }
];

export default routes;
