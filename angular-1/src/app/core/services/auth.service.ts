import { computed, Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
  private _isLoggedIn = signal(false)
  readonly isLoggedIn = computed(() => this._isLoggedIn())

  login() {
    this._isLoggedIn.set(true)
  }
}