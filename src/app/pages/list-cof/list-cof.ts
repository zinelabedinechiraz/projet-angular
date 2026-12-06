import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-cof',
  imports: [ FormsModule , CommonModule, RouterLink],
  templateUrl: './list-cof.html',
  styleUrl: './list-cof.css',
})
export class ListCof {
  list: Conference[] ;
  searchtitle: string="";
//cycle de v
//1-
  constructor(private confService: ConferenceService) {
    //services
}
//2-
ngOnInit() {
  this.list = this.confService.list;
}
participate(conf: Conference):void{
  conf.nbrReservation++;
}
}