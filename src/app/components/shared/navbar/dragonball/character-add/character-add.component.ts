import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import { Character } from '../../../../../models/character.dto';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './character-add.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterAddComponent {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  addCharacter(): void {
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }
    const newCharacter: Character = {
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power(),
    };
    // this.characters().push(newCharacter);
    // this.characters.update((characterList) => [...characterList, newCharacter]);
    this.newCharacter.emit(newCharacter);
    this._resetFields();
  }

  private _resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
