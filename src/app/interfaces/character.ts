export interface ICharacter {
    id: number;
    image: string;
    name: string;
    status: CharacterStatus;
    species: string;
    type: string;
    gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
    origin: { name: string },
    location: { name: string },
    episode: string[];
}

export const CHARACTER_STATUSES = ['Alive', 'Dead', 'unknown'] as const;
export type CharacterStatus = typeof CHARACTER_STATUSES[number];