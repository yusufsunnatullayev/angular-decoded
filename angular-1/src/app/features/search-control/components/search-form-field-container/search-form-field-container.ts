import { Component, OnInit } from '@angular/core';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { CustomFormFieldControlComponent } from '../custom-form-field-control/custom-form-field-control';

@Component({
  selector: 'app-search-form-field-container',
  templateUrl: './search-form-field-container.html',
  styleUrls: ['./search-form-field-container.css'],
  imports: [MatFormField, MatIcon, MatPrefix, CustomFormFieldControlComponent],
})
export class SearchFormFieldContainerComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
