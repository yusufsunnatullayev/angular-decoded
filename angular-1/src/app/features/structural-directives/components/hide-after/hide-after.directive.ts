import {
  Directive,
  effect,
  inject,
  input,
  OnInit,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { signal } from '@angular/core';

class HideAfterContext {
  $implicit = signal(1000);
  hideAfter = signal(0);
  counter = signal(0);
}

@Directive({
  selector: '[hideAfter]',
})
export class HideAfterDirective implements OnInit {
  private vcr = inject(ViewContainerRef);
  private template = inject(TemplateRef<HideAfterContext>);

  private context = new HideAfterContext();

  readonly delay = input<number>(0, { alias: 'hideAfter' });
  readonly placeholder = input<TemplateRef<HideAfterContext> | null>(null, {
    alias: 'hideAfterThen',
  });

  constructor() {
    effect(() => {
      const seconds = this.delay() / 1000;
      this.context.hideAfter.set(seconds);
      this.context.counter.set(seconds);
    });
  }

  ngOnInit(): void {
    this.vcr.createEmbeddedView(this.template, this.context);

    const intervalId = setInterval(() => {
      this.context.counter.update((v) => v - 1);
    }, 1000);

    setTimeout(() => {
      this.vcr.clear();

      const placeholderTpl = this.placeholder();
      if (placeholderTpl) {
        this.vcr.createEmbeddedView(placeholderTpl, this.context);
      }

      clearInterval(intervalId);
    }, this.delay());
  }

  static ngTemplateContextGuard(dir: HideAfterDirective, ctx: unknown): ctx is HideAfterContext {
    return true;
  }
}
