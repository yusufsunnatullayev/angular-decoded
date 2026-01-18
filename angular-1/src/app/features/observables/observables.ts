import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';

@Component({
  selector: 'app-observables',
  templateUrl: './observables.html',
  imports: [AsyncPipe],
})
export default class ObservablesComponent implements OnInit {
  private http = inject(HttpClient);
  protected posts$!: Observable<any[]>;

  ngOnInit(): void {
    this.posts$ = this.http
      .get<any[]>('https://jsonplaceholder.typicode.com/posts')
      .pipe(shareReplay());
    const obj$ = fromTimestamp();
    obj$.subscribe(console.log);
    setTimeout(() => {
      obj$.subscribe(console.log);
    }, 500);
  }
}

// If timestamp outside the return of Observable, then it is a Hot Observable which is multicast (share same data to every subscriber) 🚩
// If it is not then it is a Cold Observable, which is a unicast (share a new data to each subscriber) 🚩
const fromTimestamp = (): Observable<number> => {
  const timestamp = Date.now();
  return new Observable((subscriber) => {
    subscriber.next(timestamp);
  });
};
