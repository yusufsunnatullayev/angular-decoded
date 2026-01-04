import { Component, OnInit, ContentChild } from '@angular/core';
import { WIDGET } from '../../models/widget.token';
import { Widget } from '../../models/widget.interface';
import { MatDivider } from '@angular/material/divider';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-widget-wrapper',
  templateUrl: './widget-wrapper.html',
  styleUrls: ['./widget-wrapper.css'],
  imports: [MatDivider, MatButton],
})
export class WidgetWrapperComponent implements OnInit {
  @ContentChild(WIDGET as any, { static: true })
  widget!: Widget;

  ngOnInit() {
    this.widget.load();
  }

  onRefresh() {
    this.widget.refresh();
  }
}
