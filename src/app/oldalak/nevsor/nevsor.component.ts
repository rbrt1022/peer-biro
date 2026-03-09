import { Component } from '@angular/core';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { take } from 'rxjs';
import { MatExpansionModule } from '@angular/material/expansion';
import { signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-nevsor',
  imports: [MatExpansionModule, MatIconModule],
  templateUrl: './nevsor.component.html',
  styleUrl: './nevsor.component.scss',
})
export class NevsorComponent {
  constructor(
    private tser: TarolosService,
    private rou: Router,
  ) {}
  ezKurzus!: Kurzus | undefined;

  ngOnInit() {
    /*if (this.tser.aktualisKurzus$ === undefined)
    {
      this.rou.navigateByUrl('/kurzusok')
    }
    else{
      //this.ezKurzus.nev = this.tser.kurzusnev + ""
      //this.ezKurzus.kurzuskod = this.tser.kurzuskod
    }*/
    this.tser.aktualisKurzus$
      .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
      .subscribe((adat) => (this.ezKurzus = adat));
  }

  readonly panelOpenState1 = signal(false);
  readonly panelOpenState2 = signal(true);

  hallgatoHozzaadasra() {
    this.rou.navigateByUrl('/hallgatohozzaadas');
  }
}
