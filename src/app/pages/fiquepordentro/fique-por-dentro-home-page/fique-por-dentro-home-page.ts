import { Component } from '@angular/core';
import { Card } from '../../../components/card/card';
import { Breadcrumb } from '../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../components/page-hero/page-hero';

@Component({
  selector: 'app-fique-por-dentro-home-page',
  standalone: true,
  imports: [Card, Breadcrumb, PageHero],
  templateUrl: './fique-por-dentro-home-page.html',
  styleUrl: './fique-por-dentro-home-page.scss',
})
export class FiquePorDentroHomePage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Fique por dentro' }];
}
