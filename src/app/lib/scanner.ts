import { Injectable, signal } from '@angular/core';
import { FoodForm, Nutrients } from '../data/thresholds';

export interface Prefill {
  name: string;
  form: FoodForm;
  n: Nutrients;
  /** Set when the prefill came from the built-in food list, so the name
   *  can be re-localized if the user switches language afterwards. */
  foodId?: string;
}

/**
 * Lets other views (Foods, Saved) push values into the label scanner.
 *
 * Signal-based on purpose: the pending prefill is synchronous state, so
 * consumers read it in their constructor and re-run via an effect — no
 * subscriptions to clean up, nothing to leak.
 */
@Injectable({ providedIn: 'root' })
export class ScannerBus {
  /** The latest prefill pushed to the scanner, or null when none is pending. */
  readonly request = signal<Prefill | null>(null);

  send(p: Prefill) {
    this.request.set(p);
  }

  /** Forget the pending prefill so a reset sticks across navigations. */
  clear() {
    this.request.set(null);
  }
}
