import { Component } from '@angular/core';
import { Breadcrumb } from '../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../components/page-hero/page-hero';

@Component({
  selector: 'app-sobre-pee-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './o-que-e-pee-page.html',
  styleUrl: './o-que-e-pee-page.scss',
})
export class SobrePEEPage {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'O que é PEE' },
  ];
}
