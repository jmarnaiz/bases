import { effect, Injectable, signal } from '@angular/core';
import type { Character } from '../models/character.dto';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
};
@Injectable({ providedIn: 'root' })
export class DragonBallService {
  characters = signal<Character[]>(loadFromLocalStorage());
  // characters = signal<Character[]>([
  //   { id: 1, name: 'Goku', power: 1500 },
  //   { id: 2, name: 'Broly', power: 920 },
  //   { id: 3, name: 'Vegeta', power: 960 },
  //   { id: 4, name: 'Raditz', power: 450 },
  //   { id: 5, name: 'Yamcha', power: 50 },
  // ]);

  // Como internamente estoy haciendo referencia al array de characters,
  // cada vez que cambia, se dispara el efecto
  saveToLocalStorage = effect(() => {
    // console.log('Character count: ', this.characters().length);
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character) {
    this.characters.update((characterList) => [...characterList, character]);
  }
}
