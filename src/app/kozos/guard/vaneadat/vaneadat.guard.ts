import { CanActivateFn, Router } from '@angular/router';
import { Kurzus } from '../../adatszerkezetek/data';
import { TarolosService } from '../../service/tarolos/tarolos.service';
import { inject } from '@angular/core';
import { take } from 'rxjs';

export const vaneadatGuard: CanActivateFn = (route, state) => {
  return true;
};

export const kurzusGuard: CanActivateFn = (route, state) => {
  const ts = inject(TarolosService);
  const router = inject(Router)
  let ezKurzus: Kurzus | undefined;
  ts.aktualisKurzus$
          .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
          .subscribe(adat => ezKurzus = adat);
  if (ezKurzus === undefined) {
    console.log("Nincs itt kurzus more");
    router.navigate(['/kurzusok']);
    return false;
  }
  return true;
};
