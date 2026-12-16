import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
        children: [
            {
                path: 'overview',
                loadComponent: () => import('./features/dashboard/overview/overview').then((m) => m.Overview),
            },
            {
                path: 'crowd-entries',
                loadComponent: () => import('./features/crowd-entry/crowd-entries/crowd-entries').then((m) => m.CrowdEntries),
            },
            {
                path: '',
                redirectTo: 'overview',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
