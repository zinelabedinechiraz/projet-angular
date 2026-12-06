import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  list: profiles[];
  listCof: Conference[];
  searchtitle: string="";
  constructor(private confService: ConferenceService) {
      //services
  }

  friends = ["Sami", "Sarra", "Amine"];
  show = false;

  ngOnInit() {
    this.listCof = this.confService.list;
    this.listCof = this.confService.list;
    this.list = [
      { nom: "Ben Ali", prenom: "Ahmed", email: "ahmed@email.com" },
      { nom: "Trabelsi", prenom: "Sarra", email: "sarra@email.com" },
      { nom: "Gharbi", prenom: "Sami", email: "sami@email.com" }
    ];
  }
  participate(conf: Conference):void{
  conf.nbrReservation++;
}
}
