import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../../service/auth/auth.service';
import { TarolosService } from '../../service/tarolos/tarolos.service';
import { IpbFelhasznalo } from '../../adatszerkezetek/data';

export const felhasznaloGuard: CanActivateFn = () => {
  const router: Router = inject(Router);
  const authService: AuthService = inject(AuthService);

  return authService.kiVagyTe().pipe(
    take(1),
    map((felhasznalo) => {
      if (felhasznalo) {
        return true;
      }

      router.navigate(['/bejelentkezes']);
      return false;
    }),
  );
};

export const publicGuard: CanActivateFn = () => {
  const router: Router = inject(Router);
  const authService: AuthService = inject(AuthService);

  return authService.kiVagyTe().pipe(
    take(1),
    map((felhasznalo) => {
      if (!felhasznalo) {
        return true;
      }

      router.navigate(['/kurzusok']);
      return false;
    }),
  );
};

export const adminGuard: CanActivateFn = () => {
  const router: Router = inject(Router);
  const tarolosService: TarolosService = inject(TarolosService);

  return tarolosService.felhasznalo$.pipe(
    take(1),
    map((felhasznalo: IpbFelhasznalo | undefined) => {
      if (!felhasznalo) {
        router.navigate(['/kurzusok']);
        return false;
      }
      return true;
    }),
  );
};
