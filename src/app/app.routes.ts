import { Routes } from '@angular/router';
import {
  publicGuard,
  felhasznaloGuard,
  adminGuard,
} from './kozos/guard/felhasznalo/felhasznalo.guard';
import {
  beadasGuard,
  kurzusGuard,
} from './kozos/guard/vaneadat/vaneadat.guard';

export const routes: Routes = [
  {
    path: 'kurzusok',
    loadComponent: () =>
      import('./oldalak/kurzusok/kurzusok.component').then(
        (m) => m.KurzusokComponent,
      ),
    canActivate: [felhasznaloGuard],
  },
  {
    path: 'feladatok',
    loadComponent: () =>
      import('./oldalak/feladatok/feladatok.component').then(
        (m) => m.FeladatokComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: 'regisztracio',
    loadComponent: () =>
      import('./oldalak/regisztracio/regisztracio.component').then(
        (m) => m.RegisztracioComponent,
      ),
    canActivate: [publicGuard],
  },
  {
    path: 'bejelentkezes',
    loadComponent: () =>
      import('./oldalak/bejelentkezes/bejelentkezes.component').then(
        (m) => m.BejelentkezesComponent,
      ),
    canActivate: [publicGuard],
  },
  {
    path: 'ujkurzus',
    loadComponent: () =>
      import('./oldalak/ujkurzus/ujkurzus.component').then(
        (m) => m.UjkurzusComponent,
      ),
    canActivate: [adminGuard],
  },
  {
    path: 'nevsor',
    loadComponent: () =>
      import('./oldalak/nevsor/nevsor.component').then(
        (m) => m.NevsorComponent,
      ),
    canActivate: [kurzusGuard],
  },
  {
    path: 'ossznevsor',
    loadComponent: () =>
      import('./oldalak/ossznevsor/ossznevsor.component').then(
        (m) => m.OssznevsorComponent,
      ),
    canActivate: [adminGuard],
  },
  {
    path: 'ujfeladat',
    loadComponent: () =>
      import('./oldalak/ujfeladat/ujfeladat.component').then(
        (m) => m.UjfeladatComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: 'beadas',
    loadComponent: () =>
      import('./oldalak/beadas/beadas.component').then(
        (m) => m.BeadasComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard, beadasGuard],
  },
  {
    path: 'ertekeles',
    loadComponent: () =>
      import('./oldalak/ertekeles/ertekeles.component').then(
        (m) => m.ErtekelesComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: 'kurzusszerkesztes',
    loadComponent: () =>
      import('./oldalak/kurzusszerkesztes/kurzusszerkesztes.component').then(
        (m) => m.KurzusszerkesztesComponent,
      ),
    canActivate: [adminGuard, kurzusGuard],
  },
  {
    path: 'feladatszerkesztes',
    loadComponent: () =>
      import('./oldalak/feladatszerkesztes/feladatszerkesztes.component').then(
        (m) => m.FeladatszerkesztesComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: 'hallgatohozzaadas',
    loadComponent: () =>
      import('./oldalak/hallgatohozzaadas/hallgatohozzaadas.component').then(
        (m) => m.HallgatohozzaadasComponent,
      ),
    canActivate: [kurzusGuard],
  },
  {
    path: 'attekinto',
    loadComponent: () =>
      import('./oldalak/attekinto/attekinto.component').then(
        (m) => m.AttekintoComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: 'szempontszerkesztes',
    loadComponent: () =>
      import('./oldalak/szempontok/szempontok.component').then(
        (m) => m.SzempontokComponent,
      ),
    canActivate: [felhasznaloGuard, kurzusGuard],
  },
  {
    path: '',
    redirectTo: 'kurzusok',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./oldalak/hibaoldal/hibaoldal.component').then(
        (m) => m.HibaoldalComponent,
      ),
  },
];
