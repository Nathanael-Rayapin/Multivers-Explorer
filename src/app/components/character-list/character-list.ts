import { Component, input, output, ResourceRef } from '@angular/core';
import { ICharacter } from '../../interfaces/character';
import { IApiPage } from '../../interfaces/page-infos';
import { CharacterCard } from '../character-card/character-card';

@Component({
  imports: [CharacterCard],
  selector: 'app-character-list',
  styleUrl: './character-list.css',
  templateUrl: './character-list.html',
})
export class CharacterList {
  readonly page = input.required<IApiPage<ICharacter>>();
  readonly characterSelected = output<ICharacter>();

  protected selectCharacter(character: ICharacter) {
    this.characterSelected.emit(character);
  }
}
