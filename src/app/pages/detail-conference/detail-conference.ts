
import { Component, OnInit } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {

  conference: ConferenceService['list'][number] | undefined;

  // URL: id
  constructor(
    private confService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    console.log(this.currentRoute.snapshot.params['id']);

    this.conference = this.confService.list.find(
      conf => conf.id == this.currentRoute.snapshot.params['id']
    );
    console.log(this.conference);
  }
}
