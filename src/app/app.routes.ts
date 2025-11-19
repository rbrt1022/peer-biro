import { Routes } from '@angular/router';
import { publicGuard, felhasznaloGuard, adminGuard } from './kozos/guard/felhasznalo/felhasznalo.guard';

export const routes: Routes = [
    {
        path: 'kurzusok',
        loadComponent: () => import('./oldalak/kurzusok/kurzusok.component').then(m => m.KurzusokComponent),
        canActivate:[felhasznaloGuard]
    },
    {
        path: 'feladatok',
        loadComponent: () => import('./oldalak/feladatok/feladatok.component').then(m => m.FeladatokComponent),
        canActivate:[felhasznaloGuard]
    },
    {
        path: 'regisztracio',
        loadComponent: () => import('./oldalak/regisztracio/regisztracio.component').then(m => m.RegisztracioComponent),
        canActivate:[publicGuard]
    },
    {
        path: 'bejelentkezes',
        loadComponent: () => import('./oldalak/bejelentkezes/bejelentkezes.component').then(m => m.BejelentkezesComponent),
        canActivate:[publicGuard]
    },
    {
        path: 'ujkurzus',
        loadComponent: () => import('./oldalak/ujkurzus/ujkurzus.component').then(m => m.UjkurzusComponent),
        canActivate:[adminGuard]
    },
    {
        path: 'nevsor',
        loadComponent: () => import('./oldalak/nevsor/nevsor.component').then(m => m.NevsorComponent),
        canActivate:[]
    },
    {
        path: 'ossznevsor',
        loadComponent: () => import('./oldalak/ossznevsor/ossznevsor.component').then(m => m.OssznevsorComponent),
        canActivate:[adminGuard]
    },
    {
        path: 'ujfeladat',
        loadComponent: () => import('./oldalak/ujfeladat/ujfeladat.component').then(m => m.UjfeladatComponent),
        canActivate:[felhasznaloGuard]
    },
    {
        path: 'beadas',
        loadComponent: () => import('./oldalak/beadas/beadas.component').then(m => m.BeadasComponent),
        canActivate:[felhasznaloGuard]
    },
    {
        path: 'ertekeles',
        loadComponent: () => import('./oldalak/ertekeles/ertekeles.component').then(m => m.ErtekelesComponent),
        canActivate:[felhasznaloGuard]
    },
    {
        path: '',
        redirectTo: 'kurzusok',
        pathMatch: 'full'
    },
    {
        path: '**',
        loadComponent: () => import('./oldalak/hibaoldal/hibaoldal.component').then(m => m.HibaoldalComponent)
    }    
];
