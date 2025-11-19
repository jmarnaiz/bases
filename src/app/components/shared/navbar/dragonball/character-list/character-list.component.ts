import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import type { Character } from '../../../../../models/character.dto';

@Component({
  selector: 'dragonball-character-list',
  imports: [NgClass],
  templateUrl: './character-list.component.html',
})
export class CharacterListComponent {
  characters = input.required<Character[]>();
  listName = input.required<string>();
}
