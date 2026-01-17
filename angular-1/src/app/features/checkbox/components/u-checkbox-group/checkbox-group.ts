import { Component, contentChildren, effect, input, model, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { UCheckboxComponent } from '../u-checkbox/checkbox';

@Component({
  selector: 'u-checkbox-group',
  template: '<ng-content></ng-content>',
  standalone: true,
})
export class UCheckboxGroupComponent<T = any> implements FormValueControl<T[]> {
  valueField = input<keyof T | null>(null, { alias: 'uValueField' });

  value = model<T[]>([]);
  disabled = model<boolean>(false);
  touched = model<boolean>(false);

  checkboxes = contentChildren(UCheckboxComponent, { descendants: true });

  private isInternalUpdate = signal(false);

  constructor() {
    // Sync group value to child checkboxes
    effect(
      () => {
        const currentValue = this.value();
        const isDisabled = this.disabled();
        const boxes = this.checkboxes();

        if (boxes.length === 0) return;

        this.isInternalUpdate.set(true);

        boxes.forEach((checkbox) => {
          const checkboxValue = checkbox.checkboxValue();

          if (checkboxValue === undefined || checkboxValue === null) return;

          checkbox.disabled.set(isDisabled);

          const isChecked = currentValue.some((v) => this.areValuesEqual(v, checkboxValue));

          // Force update the checked state
          checkbox.checked.set(isChecked);
        });

        // Use setTimeout to ensure the update completes
        setTimeout(() => this.isInternalUpdate.set(false), 0);
      },
      { allowSignalWrites: true },
    );

    // Listen to all checkbox changes
    effect(
      () => {
        if (this.isInternalUpdate()) return;

        const boxes = this.checkboxes();

        if (boxes.length === 0) return;

        // Read all checkbox states
        const checkedStates = boxes
          .map((checkbox) => ({
            value: checkbox.checkboxValue(),
            checked: checkbox.checked(),
          }))
          .filter((state) => state.value !== undefined && state.value !== null);

        // Update group value based on checked checkboxes
        const newValue = checkedStates.filter((state) => state.checked).map((state) => state.value);

        // Only update if value actually changed
        const currentValue = this.value();
        const hasChanged =
          newValue.length !== currentValue.length ||
          newValue.some((v) => !currentValue.some((cv) => this.areValuesEqual(v, cv)));

        if (hasChanged) {
          this.value.set(newValue);
        }
      },
      { allowSignalWrites: true },
    );

    // Sync touched state from child checkboxes
    effect(
      () => {
        const boxes = this.checkboxes();
        if (boxes.length === 0) return;

        const anyTouched = boxes.some((checkbox) => checkbox.touched());
        if (anyTouched && !this.touched()) {
          this.touched.set(true);
        }
      },
      { allowSignalWrites: true },
    );
  }

  private areValuesEqual(innerValue: T, checkboxValue: T): boolean {
    const valueField = this.valueField();
    if (valueField) {
      return innerValue[valueField] === checkboxValue[valueField];
    }
    return innerValue === checkboxValue;
  }
}
