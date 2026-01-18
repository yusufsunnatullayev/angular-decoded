import { Component, OnInit } from '@angular/core';
import { HideAfterDirective } from './components/hide-after/hide-after.directive';

@Component({
  selector: 'app-structural-directives',
  templateUrl: './structural-directives.html',
  imports: [HideAfterDirective],
})
export default class StructuralDirectivesComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
