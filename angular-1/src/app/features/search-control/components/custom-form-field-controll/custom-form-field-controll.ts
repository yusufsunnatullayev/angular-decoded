import { Component, OnInit } from '@angular/core';
import { NgControl, AbstractControlDirective } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldControl } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { Observable, Subject } from 'rxjs';

export interface FormFieldValue {
  query: string;
  scope: string;
}

@Component({
  selector: 'app-custom-form-field-control',
  templateUrl: './custom-form-field-control.html',
  styleUrls: ['./custom-form-field-control.css'],
  imports: [MatSelect, MatOption, MatDivider, MatInput],
  providers: [
    {
      provide: MatFormFieldControl,
      useExisting: CustomFormFieldControlComponent,
    },
  ],
})
export class CustomFormFieldControlComponent
  implements OnInit, MatFormFieldControl<FormFieldValue>
{
  constructor() {}
  value: FormFieldValue | null = null;
  stateChanges: Observable<void> = new Subject();
  id!: string;
  placeholder!: string;
  ngControl!: NgControl | AbstractControlDirective | null;
  focused!: boolean;
  empty!: boolean;
  shouldLabelFloat!: boolean;
  required!: boolean;
  disabled!: boolean;
  errorState!: boolean;
  controlType?: string | undefined;
  autofilled?: boolean | undefined;
  userAriaDescribedBy?: string | undefined;
  disableAutomaticLabeling?: boolean | undefined;
  describedByIds?: string[] | undefined;

  setDescribedByIds(ids: string[]): void {
    // throw new Error('Method not implemented.');
  }
  onContainerClick(event: MouseEvent): void {
    // throw new Error('Method not implemented.');
  }

  ngOnInit(): void {}
}
