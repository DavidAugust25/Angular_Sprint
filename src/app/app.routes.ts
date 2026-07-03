import { Routes } from '@angular/router';
import { loginGuard } from './guards/login-guard';

export const routes: Routes = [
    {
        path: "",
        pathMatch: "full",
        loadComponent: () => import("./pages/login/login.component").then(c => c.LoginComponent)
    },
    {
        path: "home",
        canActivate: [loginGuard],
        pathMatch: "full",
        loadComponent: () => import("./pages/home/home.component").then(c => c.HomeComponent)
    },
    {
        path: "dashboard",
        pathMatch: "full",
        canActivate: [loginGuard],
        loadComponent: () => import("./pages/dashboard/dashboard.component").then(c => c.DashboardComponent)
    }
];
