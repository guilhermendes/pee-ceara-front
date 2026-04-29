import { Component, input } from '@angular/core';

@Component({
  selector: 'app-sub-card',
  imports: [],
  templateUrl: './sub-card.html',
  styleUrl: './sub-card.scss',
})
export class SubCard {
  icone = input.required<string>();
  titulo = input.required<string>();
}
