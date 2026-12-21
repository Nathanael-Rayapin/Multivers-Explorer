import { Service } from "@angular/core";
import { IApiPage } from "../interfaces/page-infos";
import { ICharacter } from "../interfaces/character";

const API_URL = 'https://rickandmortyapi.com/api/character';

@Service()
export class CharactersAPI {
  async getCharacters(abortSignal: AbortSignal): Promise<IApiPage<ICharacter>> {
    const response = await fetch(API_URL, { signal: abortSignal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  }

}