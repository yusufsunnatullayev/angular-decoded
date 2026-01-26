import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherWidgetComponent } from '../weather-widget/weather-widget';

@Component({
  selector: 'app-weather-custom-action',
  standalone: true,
  imports: [CommonModule],
  template: `<button
    (click)="onClick()"
    class="py-2 px-4 rounded-md bg-blue-500 text-white cursor-pointer"
  >
    Reload & Copy
  </button>`,
  styles: [],
})
export class WeatherCustomActionComponent {
  weatherWidget = inject(WeatherWidgetComponent);

  onClick() {
    this.weatherWidget.actions.reload();
    this.weatherWidget.actions.copyData();
  }
}
