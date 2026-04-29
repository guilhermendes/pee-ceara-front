import { Component } from '@angular/core';
import { PageHero } from '../../components/page-hero/page-hero';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-arquivos-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './arquivos-page.html',
  styleUrl: './arquivos-page.scss',
})
export class ArquivosPage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Arquivo' }];
}
