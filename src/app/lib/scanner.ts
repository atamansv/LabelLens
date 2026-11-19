import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { FoodForm, Nutrients } from '../data/thresholds';

export interface Prefill {
  name: string;
  form: FoodForm;
  n: Nutrients;
  /** Set when the prefill came from the built-in food list, so the name
   *  can be re-localized if the user switches language afterwards. */
  foodId?: string;
}

/** Lets other views (Foods, Saved) push values into the label scanner. */
@Injectable({ providedIn: 'root' })
export class ScannerBus {
  private req = new Subject<Prefill>();
  last: Prefill | null = null;

  send(p: Prefill) {
    this.last = p;
    this.req.next(p);
  }

  /** Forget the pending prefill so a reset sticks across navigations. */
  clear() {
    this.last = null;
  }

  changes$() {
    return this.req.asObservable();
  }
}
