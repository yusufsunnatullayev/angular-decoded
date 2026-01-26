import { Component } from '@angular/core';
import { WeatherWidgetComponent } from './components/weather-widget/weather-widget';
import { WeatherCustomActionComponent } from './components/weather-custom-action/weather-custom-action';

@Component({
  selector: 'app-template-outlet',
  standalone: true,
  imports: [WeatherWidgetComponent, WeatherCustomActionComponent],
  templateUrl: './template-outlet.html',
  styles: [
    `
      :host {
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .alt-header {
        font-size: 24px;
        font-weight: 300;
        margin-bottom: -6px;
      }
    `,
  ],
})
export default class TemplateOutletComponent {}
