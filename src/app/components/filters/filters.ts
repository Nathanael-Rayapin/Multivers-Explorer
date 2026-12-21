import { Component, signal } from '@angular/core';
import { STATUS_FILTERS, StatusFilter } from '../../interfaces/status-filters';

@Component({
  imports: [],
  selector: 'app-filters',
  styleUrl: './filters.css',
  templateUrl: './filters.html',
})
export class Filters {
  protected readonly statusFilters = STATUS_FILTERS;
  protected readonly activeFilter = signal<StatusFilter>('All');

  protected isFilterActive(currentFilter: StatusFilter) {
    return currentFilter === this.activeFilter();
  }

  protected selectFilter(filter: StatusFilter) {
    if (filter === this.activeFilter()) return;
    this.activeFilter.set(filter);
  }
}
