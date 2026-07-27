export interface Felhasznalo {
  azonosito: string | undefined;
  neptunkod: string;
  szerep: 'hallgato' | 'oktato' | 'admin' | 'torolt';
}

export interface Kurzus {
  kurzuskod: string;
  nev: string;
  oktatok: string[]; //inf-es azonosítók
  hallgatok: string[]; //h-s azonositók
}

export interface Feladat {
  gid: string;
  nev: string;
  beadashi: Date;
  utolagosbeadashi: Date;
  ertekeleshi: Date;
  ertekelnikell: number;
  kesvebeadvaertekelni: number;
  szempontok: Szempont[]; //Szempont
  kurzuskod: string;
  lathato: boolean;
}

export interface Szempont {
  cim: string;
  maxpont: number;
  reszpont: number;
  info: string;
  //indoklas: string;
}

export interface Beadas {
  gid: string;
  beadoazonosito: string; //h-s azonosító
  beadottcucc: string;
  beadasdatuma: Date;
  feladat: string; //Feladat.gid
  ertekelnikell: number; //ennyi hallgatót kell értékeljen
  ertekelt: number; //ennyi hallgatót értékelt
  ertekeltek: number; //ennyi értékelést kapott
}

export interface ErtekeltSzempont {
  cim: string;
  pontszam: number;
  indoklas: string;
}

export interface Ertekeles {
  gid: string;
  ki: string; //h-s azonosító
  mit: string; //beadas.gid
  szempontok: ErtekeltSzempont[];
  osszpont: number;
}

//Lokális felhasználásra
export interface ErtekeltBeadas {
  beadas: Beadas;
  ertekelesek: Ertekeles[];
}
