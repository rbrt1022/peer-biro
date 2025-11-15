import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../../service/auth/auth.service';
import { DataService } from '../../service/data/data.service';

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
  const as = inject(AuthService);
  const ds = inject(DataService);
  //const fh = await as.fhnevlekeres();
  let kfh;
  as.kiVagyTe().subscribe(async fh => {
      console.log('Guardban azonosító:', fh?.email);
      //return fh?.email?.split('@')[0]
      console.log(fh?.email?.split('@')[0]);
      kfh = fh?.email?.split('@')[0];
      
      console.log("Guard-ban a nev: "+kfh);
      let szerep;
      if (kfh != undefined) {
        szerep = await ds.lekerFelhasznaloSzerep(kfh)
        //console.log("Guard-ban a szerep: "+szerep);
        
      }

      if (szerep == 'admin') {
        return true;
      }
      else{
        console.log('Nem vagy admin tetyám!');
        router.navigate(['/kurzusok']);
        return false;
      }
    });
  return true;
  
};