import { CanActivateFn, Router } from '@angular/router';
import {
  IpbBeadas,
  IpbFeladat,
  IpbFelhasznalo,
  IpbKurzus,
} from '../../adatszerkezetek/data';
import { TarolosService } from '../../service/tarolos/tarolos.service';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DataService } from '../../service/data/data.service';

export const vaneadatGuard: CanActivateFn = () => {
  return true;
};

export const kurzusGuard: CanActivateFn = async () => {
  const taroloService: TarolosService = inject(TarolosService);
  const router: Router = inject(Router);

  const ezKurzus: IpbKurzus | undefined = await firstValueFrom(
    taroloService.aktualisKurzus$,
  );
  if (ezKurzus === undefined) {
    router.navigate(['/kurzusok']);
    return false;
  }
  return true;
};

export const beadasGuard: CanActivateFn = async () => {
  const taroloService: TarolosService = inject(TarolosService);
  const dataService: DataService = inject(DataService);
  const router: Router = inject(Router);

  let beadasok: IpbBeadas[] = [];
  const ezFelhasznalo: IpbFelhasznalo | undefined = await firstValueFrom(
    taroloService.felhasznalo$,
  );
  const ezFeladat: IpbFeladat | undefined = await firstValueFrom(
    taroloService.aktualisFeladat$,
  );
  dataService
    .lekerHallgatoBeadastEgyFeladathoz(
      ezFeladat!.gid!,
      ezFelhasznalo!.azonosito!,
    )
    .then((adat) => {
      beadasok = adat;
    })
    .then(() => {
      if (beadasok.length > 0 && ezFelhasznalo?.szerep == 'hallgato') {
        router.navigate(['/attekinto']);
        return false;
      }

      return true;
    });
  return true;
};
