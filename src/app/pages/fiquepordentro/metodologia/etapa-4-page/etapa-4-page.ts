import { Component } from '@angular/core';
import { PageHero } from '../../../../components/page-hero/page-hero';
import { Breadcrumb } from '../../../../components/breadcrumb/breadcrumb';
import { SubCard } from '../../../../components/sub-card/sub-card';

@Component({
  selector: 'app-etapa-4-page',
  standalone: true,
  imports: [PageHero, Breadcrumb, SubCard],
  templateUrl: './etapa-4-page.html',
  styleUrl: './etapa-4-page.scss',
})
export class Etapa4Page {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Metodologia', link: '/fique-por-dentro/metodologia' },
    { label: '4º Etapa' },
  ];
}
