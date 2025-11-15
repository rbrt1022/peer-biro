import { Component } from '@angular/core';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { Kurzus } from '../../kozos/adatszerkezetek/data';

@Component({
  selector: 'app-nevsor',
  imports: [],
  templateUrl: './nevsor.component.html',
  styleUrl: './nevsor.component.scss'
})
export class NevsorComponent {
  constructor(private tser: TarolosService, private rou: Router){}
  ezKurzus!: Kurzus;
  
  ngOnInit(){
    if (this.tser.kurzuskod === undefined)
    {
      this.rou.navigateByUrl('/kurzusok')
    }
    else{
      //this.ezKurzus.nev = this.tser.kurzusnev + ""
      //this.ezKurzus.kurzuskod = this.tser.kurzuskod
      this.ezKurzus = this.tser.aktualisKurzus
    }
    
  }
}
