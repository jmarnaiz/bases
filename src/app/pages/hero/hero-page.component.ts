import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {
  public name = signal('Ironman');
  public age = signal(45);

  // Es 'computed' porque si 'age' cambia, tiene que volver a
  // recalcular la descripción
  heroDescription = computed(() => `${this.name()} - ${this.age()}`);

  // public getHeroDescription(): string {
  //   return `${this.name()} - ${this.age()}`;
  // }

  public changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  public resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }

  public changeAge() {
    this.age.set(60);
  }
}
