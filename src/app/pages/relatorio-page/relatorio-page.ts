import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Card } from '../../components/card/card';
import { AppModalComponent, type ModalPdfContent } from '../../components/modal/modal';
import { PageHero } from '../../components/page-hero/page-hero';

type ReportCard = {
  title: string;
  description: string;
  pdfUrl: string;
};

@Component({
  selector: 'app-relatorio-page',
  imports: [Breadcrumb, PageHero, Card, AppModalComponent],
  templateUrl: './relatorio-page.html',
  styleUrl: './relatorio-page.scss',
})
export class RelatorioPage {
  readonly breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Relatório' }];
  readonly reportCards: readonly ReportCard[] = [
    {
      title: 'Relatório de monitoramento do Plano Estadual de Educação do Ceará 2016-2021',
      description:
        'Acompanha e analisa a execução das metas do plano, consolidando dados e indicadores educacionais do período.',
      pdfUrl: 'assets/arquivos/1_relatorio_de_monitoramento2016_2021.pdf',
    },
    {
      title: '2ª Relatório de monitoramento do Plano Estadual de Educação do Ceará 2022-2023',
      description:
        'Monitora a continuidade das metas educacionais, avaliando avanços recentes e atualizando indicadores do novo ciclo do plano.',
      pdfUrl: 'assets/arquivos/2_relatorio_de_minitoramento.pdf',
    },
  ];

  activeReport: ReportCard | null = null;

  get activeModalContent(): ModalPdfContent | null {
    if (!this.activeReport) {
      return null;
    }

    return {
      kind: 'pdf',
      title: this.activeReport.title,
      description: this.activeReport.description,
      url: this.activeReport.pdfUrl,
      size: 'full',
    };
  }

  openReport(report: ReportCard): void {
    this.activeReport = report;
  }

  closeReport(): void {
    this.activeReport = null;
  }
}
