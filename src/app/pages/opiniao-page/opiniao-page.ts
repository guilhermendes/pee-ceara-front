import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-opiniao-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './opiniao-page.html',
  styleUrl: './opiniao-page.scss',
})
export class OpiniaoPage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Deixe sua opinião' }];
}
