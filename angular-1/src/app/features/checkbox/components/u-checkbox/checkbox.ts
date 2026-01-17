import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, input, model } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

@Component({
  selector: 'u-checkbox',
  imports: [NgClass],
  templateUrl: './checkbox.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UCheckboxComponent implements FormCheckboxControl {
  // Models
  checked = model<boolean>(false);
  disabled = model<boolean>(false, { alias: 'uDisabled' });
  readonly = model<boolean>(false);
  touched = model<boolean>(false);
  uChecked = model(false);

  // Inputs
  checkboxValue = input<any | null>(null, { alias: 'uValue' });
  id = input<string | null>(null, { alias: 'uId' });
  label = input('');

  // constructor() {
  //   effect(() => {
  //     const uCheckedValue = this.uChecked();
  //     if (this.checked() !== uCheckedValue) {
  //       this.checked.set(uCheckedValue);
  //     }
  //   });

  //   effect(() => {
  //     const checkedValue = this.checked();
  //     if (this.uChecked() !== checkedValue) {
  //       this.uChecked.set(checkedValue);
  //     }
  //   });
  // }

  toggle() {
    if (this.disabled() || this.readonly()) return;

    this.checked.update((val) => !val);
    this.uChecked.update((val) => !val);
    this.markAsTouched();
  }

  handleKeydown(event: KeyboardEvent) {
    if (this.disabled() || this.readonly()) return;

    const isEnter = event.key === 'Enter';
    const isSpace = event.key === ' ';

    if (isEnter || isSpace) {
      this.checked.update((val) => !val);
      this.uChecked.update((val) => !val);
      this.markAsTouched();
      event.preventDefault();
    }
  }

  markAsTouched() {
    if (!this.touched()) {
      this.touched.set(true);
    }
  }
}
