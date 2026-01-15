import { Component, OnInit } from '@angular/core';
import { WidgetWrapperComponent } from './components/widget-wrapper/widget-wrapper';
import { VelocityWidgetComponent } from './components/velocity-widget/velocity-widget';
import { WeatherWidgetComponent } from './components/weather-widget/weather-widget';

@Component({
  standalone: true,
  selector: 'app-patterns-example',
  templateUrl: './patterns-example.html',
  imports: [WidgetWrapperComponent, VelocityWidgetComponent, WeatherWidgetComponent],
})
export default class PatternsExampleComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
