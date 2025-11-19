import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter.component.html',
  styles: `
  button {
    padding: 5px;
    margin: 5px 10px;
    width: 75px
  }
  `,
})
export class CounterComponent {
  public counter: number = 10;
  public counterSignal = signal(10);

  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update((currentValue) => currentValue + value);
  }

  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
