import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [RouterLink],
})
export default class HomeComponent implements OnInit {
  navigations = [
    {
      id: 1,
      title: 'Css Lesson',
      path: '/css-lesson',
    },
    {
      id: 2,
      title: 'Cdk',
      path: '/cdk',
    },
    {
      id: 3,
      title: 'Forms',
      path: '/forms',
    },
    {
      id: 4,
      title: 'Patterns',
      path: '/patterns-example',
    },
    {
      id: 5,
      title: 'Search Controll',
      path: '/search-controll',
    },
    {
      id: 6,
      title: 'Rxjs',
      path: '/rxjs',
    },
    {
      id: 7,
      title: 'Checkbox',
      path: '/checkbox',
    },
    {
      id: 8,
      title: 'Observables',
      path: '/observables',
    },
    {
      id: 9,
      title: 'Structural Directives',
      path: '/structural-directives',
    },
    {
      id: 10,
      title: 'Template Outlet',
      path: '/template-outlet',
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
