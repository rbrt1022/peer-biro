import { Component } from '@angular/core';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { take } from 'rxjs';

@Component({
  selector: 'app-nevsor',
  imports: [],
  templateUrl: './nevsor.component.html',
  styleUrl: './nevsor.component.scss'
})
export class NevsorComponent {
  constructor(private tser: TarolosService, private rou: Router){}
  ezKurzus!: Kurzus | undefined;
  
  ngOnInit(){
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
      .subscribe(adat => this.ezKurzus = adat);
    
  }
}
