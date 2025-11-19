import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import type { Character } from '../../models/character.dto';

@Component({
  selector: 'app-dragonball-page',
  imports: [NgClass],
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  name = signal('');
  power = signal(0);
  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 1500 },
    // { id: 2, name: 'Broly', power: 920 },
    // { id: 3, name: 'Vegeta', power: 960 },
    // { id: 4, name: 'Raditz', power: 450 },
    // { id: 5, name: 'Yamcha', power: 50 },
  ]);

  addCharacter(): void {
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }
    const newCharacter: Character = {
      id: this.characters.length + 1,
      name: this.name(),
      power: this.power(),
    };
    // this.characters().push(newCharacter);
    this.characters.update((characterList) => [...characterList, newCharacter]);
    this._resetFields();
  }

  private _resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
