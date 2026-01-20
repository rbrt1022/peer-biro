import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../../service/auth/auth.service';
import { TarolosService } from '../../service/tarolos/tarolos.service';
import { Felhasznalo } from '../../adatszerkezetek/data';

export const felhasznaloGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const as = inject(AuthService);

  return as.kiVagyTe().pipe(
    take(1),
    map(felhasznalo => {
      if (felhasznalo) {
        return true;
      }
      
      console.log('Csákány!');
      router.navigate(['/bejelentkezes']);
      return false;
    })
  );
};

export const publicGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const as = inject(AuthService);

  return as.kiVagyTe().pipe(
    take(1),
    map(felhasznalo => {
      if (!felhasznalo) {
        return true;
      }
      
      console.log('Nem vagy bejelentkezve tetyám!');
      router.navigate(['/kurzusok']);
      return false;
    })
  );
};

export const adminGuard: CanActivateFn = async (route, state) => {
  const router = inject(Router);
  const ts = inject(TarolosService);
  let ezFelhasznalo: Felhasznalo | undefined;
  ts.felhasznalo$
          .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
          .subscribe(adat => ezFelhasznalo = adat);
  if (ezFelhasznalo === undefined) {
    console.log("Nem vagy admin tetyám!");
    router.navigate(['/kurzusok']);
    return false;
  }
  return true;
};