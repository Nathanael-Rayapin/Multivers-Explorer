import { CHARACTER_STATUSES } from "./character";

export const STATUS_FILTERS = ['All', ...CHARACTER_STATUSES] as const;
export type StatusFilter = typeof STATUS_FILTERS[number];