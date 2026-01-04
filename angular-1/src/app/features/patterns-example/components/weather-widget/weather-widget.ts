import { Component } from '@angular/core';
import { WIDGET } from '../../models/widget.token';
import { Widget } from '../../models/widget.interface';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-weather-widget',
  templateUrl: './weather-widget.html',
  styleUrls: ['./weather-widget.css'],
  imports: [MatProgressBar, MatIcon],
  providers: [
    {
      provide: WIDGET,
      useExisting: WeatherWidgetComponent,
    },
  ],
})
export class WeatherWidgetComponent implements Widget {
  isLoading = false;
  load() {
    console.log('Load data from WEATHER API... ');
  }
  refresh() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }
}
