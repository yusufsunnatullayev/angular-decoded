import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { ScreenshotService } from '../../core/services/screen-shot.service';

@Component({
  selector: 'app-css-lesson',
  templateUrl: './css-lesson.html',
  styleUrls: ['./css-lesson.css'],
})
export default class CssLessonComponent implements OnInit {
  screenshotService = inject(ScreenshotService);
  imagePreview = signal<string | null>(null);

  constructor() {
    effect(() => {
      const img = this.screenshotService.capturedImage();
      if (img) this.imagePreview.set(img);
    });
    console.log(this.imagePreview());
  }

  ngOnInit(): void {
    console.log(window);
  }

  capture() {
    setTimeout(async () => {
      await this.screenshotService.captureSelection();
    }, 300);
  }
}
