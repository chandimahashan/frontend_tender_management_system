import React from 'react';
import DashboardPage      from '../../pages/DashboardPage';
import TenderPage         from '../../pages/TenderPage';
import EmployeePage       from '../../pages/EmployeePage';
import ReportsPage        from '../../pages/ReportsPage';
import AIAssistantPage    from '../../pages/AIAssistantPage';
import NotificationsPage  from '../../pages/NotificationsPage';
import SettingsPage       from '../../pages/SettingsPage';

export const NAV_ROUTES = [
  {
    path:    '/',
    label:   'Dashboard',
    iconKey: 'dashboard',
    element: <DashboardPage />,
    end:     true,
    section: 'Main',
  },
  {
    path:    '/tenders',
    label:   'Tenders',
    iconKey: 'tenders',
    element: <TenderPage />,
  },
  {
    path:    '/employees',
    label:   'Employees',
    iconKey: 'employees',
    element: <EmployeePage />,
  },
  {
    path:    '/reports',
    label:   'Reports',
    iconKey: 'reports',
    element: <ReportsPage />,
    section: 'Analytics',
  },
  {
    path:    '/ai-assistant',
    label:   'AI Assistant',
    iconKey: 'ai',
    element: <AIAssistantPage />,
    section: 'Tools',
  },
  {
    path:    '/notifications',
    label:   'Notifications',
    iconKey: 'bell',
    element: <NotificationsPage />,
    badge:   3,
    section: 'Account',
  },
  {
    path:    '/settings',
    label:   'Settings',
    iconKey: 'settings',
    element: <SettingsPage />,
  },
];
