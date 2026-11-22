export interface IpbFelhasznalo {
  azonosito: string | undefined;
  neptunkod: string;
  szerep: 'hallgato' | 'oktato' | 'admin' | 'torolt';
}

export interface IpbKurzus {
  kurzuskod: string;
  nev: string;
  oktatok: string[]; //inf-es azonosítók
  hallgatok: string[]; //h-s azonositók
}

export interface IpbFeladat {
  gid: string;
  nev: string;
  beadashi: Date;
  utolagosbeadashi: Date;
  ertekeleshi: Date;
  ertekelnikell: number;
  kesvebeadvaertekelni: number;
  szempontok: IpbSzempont[]; //IpbSzempont
  kurzuskod: string;
  lathato: boolean;
}

export interface IpbSzempont {
  cim: string;
  maxpont: number;
  reszpont: number;
  info: string;
  //indoklas: string;
}

export interface IpbBeadas {
  gid: string;
  beadoazonosito: string; //h-s azonosító
  beadottcucc: string;
  beadasdatuma: Date;
  feladat: string; //Feladat.gid
  ertekelnikell: number; //ennyi hallgatót kell értékeljen
  ertekelt: number; //ennyi hallgatót értékelt
  ertekeltek: number; //ennyi értékelést kapott
}

export interface IpbErtekeltSzempont {
  cim: string;
  pontszam: number;
  indoklas: string;
}

export interface IpbErtekeles {
  gid: string;
  ki: string; //h-s azonosító
  mit: string; //beadas.gid
  szempontok: IpbErtekeltSzempont[];
  osszpont: number;
}

//Lokális felhasználásra
export interface IpbErtekeltBeadas {
  beadas: IpbBeadas;
  ertekelesek: IpbErtekeles[];
}
