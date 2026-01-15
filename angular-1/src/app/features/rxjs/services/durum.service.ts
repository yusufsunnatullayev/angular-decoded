import { Injectable } from '@angular/core';
import { delay, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DurumService {
  makeDurum(id: number) {
    return of({ order: "Durum" }).pipe(delay(1000));
  }
}
