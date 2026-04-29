import { Component, computed, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';

export type CardActionType = 'link' | 'button';

@Component({
  selector: 'app-card',
  imports: [RouterModule],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  actionType = input<CardActionType>('link');
  classId = input<string>('');
  className = input<string>('');
  link = input<string>('');
  minHeight = input<string>('');
  imgSrc = input.required<string>();
  titulo = input.required<string>();
  descricao = input.required<string>();
  etapa = input<string>('');
  nomeBotao = input<string>('Ver mais');
  iconeMaterial = input<string>('');
  cardActivated = output<void>();

  fullImgPath = computed(() => `assets/img/${this.imgSrc()}`);
  accessibleCardLabel = computed(() => {
    const parts = [this.etapa(), this.titulo(), this.descricao(), this.nomeBotao()]
      .map((value) => value?.trim())
      .filter(Boolean);

    return parts.join('. ');
  });

  onCardClick(): void {
    this.cardActivated.emit();
  }
}
