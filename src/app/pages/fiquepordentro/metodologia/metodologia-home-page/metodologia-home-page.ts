import { Component } from '@angular/core';
import { Breadcrumb } from '../../../../components/breadcrumb/breadcrumb';
import { Card } from '../../../../components/card/card';
import { PageHero } from '../../../../components/page-hero/page-hero';

@Component({
  selector: 'app-metodologia-home-page',
  standalone: true,
  imports: [Breadcrumb, Card, PageHero],
  templateUrl: './metodologia-home-page.html',
  styleUrl: './metodologia-home-page.scss',
})
export class MetodologiaHomePage {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Metodologia' },
  ];
}
