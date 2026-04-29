import { Component } from '@angular/core';
import { Breadcrumb } from '../../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../../components/page-hero/page-hero';
import { SubCard } from '../../../../components/sub-card/sub-card';

@Component({
  selector: 'app-etapa-3-page',
  imports: [PageHero, Breadcrumb, SubCard],
  standalone: true,
  templateUrl: './etapa-3-page.html',
  styleUrl: './etapa-3-page.scss',
})
export class Etapa3Page {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Metodologia', link: '/fique-por-dentro/metodologia' },
    { label: '3º Etapa' },
  ];
}
