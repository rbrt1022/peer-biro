import { CanActivateFn, Router } from '@angular/router';
import {
  Beadas,
  Feladat,
  Felhasznalo,
  Kurzus,
} from '../../adatszerkezetek/data';
import { TarolosService } from '../../service/tarolos/tarolos.service';
import { inject } from '@angular/core';
import { pipe, take } from 'rxjs';
import { DataService } from '../../service/data/data.service';

export const vaneadatGuard: CanActivateFn = (route, state) => {
  return true;
};

export const kurzusGuard: CanActivateFn = (route, state) => {
  const ts = inject(TarolosService);
  const router = inject(Router);
  let ezKurzus: Kurzus | undefined;
  ts.aktualisKurzus$
    .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
    .subscribe((adat) => (ezKurzus = adat));
  if (ezKurzus === undefined) {
    console.log('Nincs itt kurzus more');
    router.navigate(['/kurzusok']);
    return false;
  }
  return true;
};

export const beadasGuard: CanActivateFn = (route, state) => {
  const ts = inject(TarolosService);
  const ds = inject(DataService);

  const router = inject(Router);
  let beadasok: Beadas[] = [];
  let ezFelhasznalo: Felhasznalo | undefined;
  let ezFeladat: Feladat | undefined;
  ts.felhasznalo$.pipe(take(1)).subscribe((adat) => (ezFelhasznalo = adat));
  ts.aktualisFeladat$.pipe(take(1)).subscribe((adat) => (ezFeladat = adat));
  ds.lekerHallgatoBeadastEgyFeladathoz(
    ezFeladat?.gid!,
    ezFelhasznalo?.azonosito!,
  )
    .then((adat) => {
      beadasok = adat;
    })
    .then(() => {
      if (beadasok.length > 0 && ezFelhasznalo?.szerep == 'hallgato') {
        console.log('Már van beadás erre a feladatra');
        router.navigate(['/attekinto']);
        return false;
      }
      console.log('Itt vagyok');
      console.log(beadasok.length);

      return true;
    });
  return true;
};
