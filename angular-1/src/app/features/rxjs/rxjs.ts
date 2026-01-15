import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { concatMap, exhaustMap, map, mergeMap, Observable, Subject, switchMap, take, tap, zip } from 'rxjs';
import { MatAnchor } from '@angular/material/button';
import { DurumService } from './services/durum.service';

type Durum = ['flat bread', 'meat', 'sauce', 'tomato', 'cabbage'];

interface Order {
  amount: number;
  customerId: number;
}

interface Product {
  product: Durum;
  customerId: number;
}

let flatBreadCounter = 0;
let meatCounter = 0;
let sauceCounter = 0;
let tomatoCounter = 0;
let cabbageCounter = 0;
let customerId = 0;

@Component({
  standalone: true,
  selector: 'app-rxjs',
  templateUrl: './rxjs.html',
  imports: [AsyncPipe, JsonPipe, MatAnchor],
})
export default class RxjsComponent implements OnInit {
  // 1 🚩
  durum$!: Observable<Durum>;
  delivery$!: Observable<Product>;

  _order = new Subject<Order>();
  _flatBread = new Subject<'flat bread'>();
  _meat = new Subject<'meat'>();
  _sauce = new Subject<'sauce'>();
  _tomato = new Subject<'tomato'>();
  _cabbage = new Subject<'cabbage'>();

  ngOnInit(): void {
    // zip and combineLatest operators 🚩
    this.durum$ = zip(
      this._flatBread.pipe(
        map((ing) => `${ing} ${++flatBreadCounter}`),
        tap(console.log)
      ),
      this._meat.pipe(
        map((ing) => `${ing} ${++meatCounter}`),
        tap(console.log)
      ),
      this._sauce.pipe(
        map((ing) => `${ing} ${++sauceCounter}`),
        tap(console.log)
      ),
      this._tomato.pipe(
        map((ing) => `${ing} ${++tomatoCounter}`),
        tap(console.log)
      ),
      this._cabbage.pipe(
        map((ing) => `${ing} ${++cabbageCounter}`),
        tap(console.log)
      )
    ).pipe(tap((durum) => console.log('Enjoy!', durum)));

    // mergeMap and switchMap operators 🚩
    this.delivery$ = this._order.pipe(
      tap((order) => console.log('New order:', order)),
      mergeMap(({ amount, customerId }) =>
        this.durum$.pipe(
          take(amount),
          map((durum) => ({ product: durum, customerId }))
        )
      ),
      tap((product) => console.log('Delivered:', product))
    );
  }

  dispatchOrder() {
    const amount = Math.floor(Math.random() * 3) + 1;
    ++customerId;
    this._order.next({ customerId, amount });
  }

  // 2 🚩

  // private readonly durum = inject(DurumService);

  // order = new Subject<{ id: number }>();

  // ngOnInit(): void {
  //   this.order
  //     .pipe(
  //       tap((order) => console.log('order for user:', order.id)),
  //       exhaustMap((user) => this.durum.makeDurum(user.id))
  //     )
  //     .subscribe(console.log);
  // }
}
