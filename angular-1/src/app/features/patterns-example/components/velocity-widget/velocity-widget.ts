import { Component } from '@angular/core';
import { WIDGET } from '../../models/widget.token';
import { Widget } from '../../models/widget.interface';
import { MatSpinner } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-velocity-widget',
  templateUrl: './velocity-widget.html',
  styleUrls: ['./velocity-widget.css'],
  imports: [MatSpinner, MatIcon],
  providers: [
    {
      provide: WIDGET,
      useExisting: VelocityWidgetComponent,
    },
  ],
})
export class VelocityWidgetComponent implements Widget {
  isRefreshing = false;

  load() {
    console.log('Load data from JIRA API... ');
  }
  refresh() {
    this.isRefreshing = true;
    setTimeout(() => {
      this.isRefreshing = false;
    }, 2500);
  }
}
