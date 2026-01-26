import {
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
  untracked,
  isSignal,
  linkedSignal,
  Injector,
} from '@angular/core';
import { CounterService } from './counter.service';

interface ShippingMethod {
  id: number;
  name: string;
}

@Component({
  selector: 'app-signals',
  templateUrl: './signals.html',
})
export default class SignalsComponent implements OnInit {
  private counterService = inject(CounterService);
  private injector = inject(Injector);

  currentUser = signal({ name: 'Yusuf', age: 24 });
  showCount = signal(true);
  count = this.counterService.count;

  shippingOptions = signal<ShippingMethod[]>([
    { id: 0, name: 'Ground' },
    { id: 1, name: 'Air' },
    { id: 2, name: 'Sea' },
  ]);
  selectedOption = linkedSignal<ShippingMethod[], ShippingMethod>({
    // `selectedOption` is set to the `computation` result whenever this `source` changes.
    source: this.shippingOptions,
    computation: (newOptions, previous) => {
      // If the newOptions contain the previously selected option, preserve that selection.
      // Otherwise, default to the first option.
      return newOptions.find((opt) => opt.id === previous?.value.id) ?? newOptions[0];
    },
  });

  doubleCount = computed(() => {
    if (this.showCount()) {
      return `Doubled: ${this.count() * 2}`;
    } else {
      return 'Count is hidden';
    }
  });

  value1 = isSignal(this.count);
  value2 = isSignal(42);

  constructor() {
    effect(() => {
      console.log(`User set to ${this.currentUser()} and the counter is ${untracked(this.count)}`);
    });

    this.changeShipping(2);
    this.changeShippingOptions();
    console.log(this.selectedOption());
  }

  ngOnInit(): void {}

  increment() {
    this.counterService.increment();
  }

  changeShipping(index: number) {
    this.selectedOption.set(this.shippingOptions()[index]);
  }
  changeShippingOptions() {
    this.shippingOptions.set([
      { id: 0, name: 'Email' },
      { id: 1, name: 'Sea' },
      { id: 2, name: 'Postal Service' },
    ]);
  }

  initializeLogging(): void {
    effect(
      () => {
        console.log(`The count is: ${this.count()}`);
      },
      { injector: this.injector },
    );
  }
}
