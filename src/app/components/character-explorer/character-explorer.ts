import { Component, inject, linkedSignal, resource } from '@angular/core';
import { CharacterList } from '../character-list/character-list';
import { CharactersAPI } from '../../services/characters-api';
import { CharacterPreview } from '../character-preview/character-preview';
import { ICharacter } from '../../interfaces/character';

@Component({
  imports: [CharacterList, CharacterPreview],
  selector: 'app-character-explorer',
  styleUrl: './character-explorer.css',
  templateUrl: './character-explorer.html',
})
export class CharacterExplorer {
  private readonly charactersApi = inject(CharactersAPI);

  protected readonly charactersResource = resource({
    loader: ({ abortSignal }) => this.charactersApi.getCharacters(abortSignal),
  })

  protected readonly selectedCharacter = linkedSignal(
    () => this.charactersResource.value()?.results[0]
  );
}
