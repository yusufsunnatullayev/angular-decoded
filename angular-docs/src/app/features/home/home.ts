import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [RouterLink],
})
export class HomeComponent {
  routes = [
    {
      id: 1,
      label: 'Signals',
      route: '/signals',
    },
  ];
}
