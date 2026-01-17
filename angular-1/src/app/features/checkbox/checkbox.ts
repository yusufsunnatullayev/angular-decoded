import { Component, signal } from '@angular/core';
import { UCheckboxComponent } from './components/u-checkbox/checkbox';
import { UCheckboxGroupComponent } from './components/u-checkbox-group/checkbox-group';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { form, Field } from '@angular/forms/signals';

interface Preference {
  id: string;
  label: string;
}

@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.html',
  imports: [UCheckboxComponent, UCheckboxGroupComponent, FormsModule, JsonPipe, Field],
})
export default class CheckboxComponent {
  protected readonly checked = signal(false);

  model = signal({
    selectedPreferences: [{ id: 'email', label: 'Email notifications' }],
  });

  form = form(this.model);

  onChange(e: boolean) {
    this.checked.set(e);
  }

  onValueChange(items: any[]) {
    console.log(items);
    console.log(this.form().value());
  }

  readonly preferences: Preference[] = [
    { id: 'email', label: 'Email notifications' },
    { id: 'sms', label: 'SMS notifications' },
    { id: 'push', label: 'Push notifications' },
    { id: 'newsletter', label: 'Weekly newsletter' },
  ];

  onPreferencesChange(values: any) {
    this.form().setControlValue({ selectedPreferences: values });
    console.log('Selected preferences:', values);
  }
}
