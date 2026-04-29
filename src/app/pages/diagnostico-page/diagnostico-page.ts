import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-diagnostico-page',
  imports: [Breadcrumb, PageHero],
  standalone: true,
  templateUrl: './diagnostico-page.html',
  styleUrl: './diagnostico-page.scss',
})
export class DiagnosticoPage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Diagnóstico' }];
}
