import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './faq-page.html',
  styleUrl: './faq-page.scss',
})
export class FaqPage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Faq' }];
}
