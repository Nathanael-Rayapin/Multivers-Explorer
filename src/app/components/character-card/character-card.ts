import { Component, computed, input } from '@angular/core';
import { ICharacter } from '../../interfaces/character';
import { getGlowColor, getSpeciesLabel, STATUS_COLORS } from '../../utilities/character-display';

@Component({
  imports: [],
  selector: 'app-character-card',
  styleUrl: './character-card.css',
  templateUrl: './character-card.html',
})
export class CharacterCard {
  characterInfos = input.required<ICharacter>();

  protected readonly glowColor = computed(() => getGlowColor(this.characterInfos()));

  protected readonly formattedId = computed(
    () => `#${this.characterInfos().id.toString().padStart(3, '0')}`
  );

  protected readonly statusColor = computed(
    () => STATUS_COLORS[this.characterInfos().status]
  );

  protected readonly speciesLabel = computed(
    () => getSpeciesLabel(this.characterInfos())
  );
}
