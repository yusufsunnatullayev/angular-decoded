import { Component, OnInit } from '@angular/core';
import { SearchFormFieldContainerComponent } from './components/search-form-field-container/search-form-field-container';
import { CustomFormFieldControllComponent } from './components/custom-form-field-controll/custom-form-field-controll';

@Component({
  standalone: true,
  selector: 'app-search-control',
  templateUrl: './search-control.html',
  imports: [SearchFormFieldContainerComponent, CustomFormFieldControllComponent],
})
export class SearchControllComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
