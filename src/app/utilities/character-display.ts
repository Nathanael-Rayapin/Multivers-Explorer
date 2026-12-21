import { CharacterStatus, ICharacter } from "../interfaces/character";


export const GLOW_COLORS = ['#7dd3fc', '#a78bfa', '#f0abfc', '#fde047', '#86efac', '#fda4af'] as const;

export const STATUS_COLORS: Record<CharacterStatus, string> = {
    Alive: 'text-emerald-300',
    Dead: 'text-rose-300',
    unknown: 'text-slate-300',
};

export function getGlowColor(character: ICharacter): string {
    return GLOW_COLORS[character.id % GLOW_COLORS.length];
}

export function getSpeciesLabel({ species, type }: ICharacter): string {
    return type ? `${species} · ${type}` : species;
}