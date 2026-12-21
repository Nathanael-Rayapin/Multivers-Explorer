import { Component, computed, input } from '@angular/core';
import { ICharacter } from '../../interfaces/character';
import { getGlowColor, getSpeciesLabel, STATUS_COLORS } from '../../utilities/character-display';

@Component({
  imports: [],
  selector: 'app-character-preview',
  styleUrl: './character-preview.css',
  templateUrl: './character-preview.html',
})
export class CharacterPreview {
  readonly character = input.required<ICharacter>();

  protected readonly glowColor = computed(
    () => getGlowColor(this.character())
  );

  protected readonly statusColor = computed(
    () => STATUS_COLORS[this.character().status]
  );

  protected readonly speciesLabel = computed(
    () => getSpeciesLabel(this.character())
  );

  protected readonly details = computed(() => {
    const { gender, origin, location, episode } = this.character();
    const count = episode.length;

    return [
      { label: 'Gender', value: gender },
      { label: 'Origin', value: origin.name },
      { label: 'Last known location', value: location.name },
      { label: 'Episodes', value: `${count} ${count > 1 ? 'episodes' : 'episode'}` },
    ];
  });
}