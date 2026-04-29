import { Component } from '@angular/core';
import { Breadcrumb } from '../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../components/page-hero/page-hero';

@Component({
  selector: 'app-estrutura-pee-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './estrutura-pee-page.html',
  styleUrl: './estrutura-pee-page.scss',
})
export class EstruturaPeePage {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Estrutura PEE' },
  ];

}
