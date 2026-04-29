import { Component } from '@angular/core';

import { Breadcrumb } from '../../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../../components/page-hero/page-hero';
import { SubCard } from '../../../../components/sub-card/sub-card';

@Component({
  selector: 'app-etapa-2-page',
  standalone: true,
  imports: [PageHero, Breadcrumb, SubCard],
  templateUrl: './etapa-2-page.html',
  styleUrl: './etapa-2-page.scss',
})
export class Etapa2Page {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Metodologia', link: '/fique-por-dentro/metodologia' },
    { label: '2º Etapa' },
  ];
}
