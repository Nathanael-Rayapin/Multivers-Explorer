import { Component, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Searchbar } from './components/searchbar/searchbar';
import { Filters } from './components/filters/filters';
import { CharacterExplorer } from './components/character-explorer/character-explorer';

@Component({
  imports: [Navbar, Searchbar, Filters, CharacterExplorer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('multiverse-explorer');
}
