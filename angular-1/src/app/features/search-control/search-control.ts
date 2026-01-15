import { Component, OnInit } from '@angular/core';
import { SearchFormFieldContainerComponent } from './components/search-form-field-container/search-form-field-container';

@Component({
  standalone: true,
  selector: 'app-search-control',
  templateUrl: './search-control.html',
  imports: [SearchFormFieldContainerComponent],
})
export default class SearchControllComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
