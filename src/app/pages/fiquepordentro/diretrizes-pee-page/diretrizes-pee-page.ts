import { Component } from '@angular/core';
import { Breadcrumb } from '../../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../../components/page-hero/page-hero';

interface DiretrizItem {
  id: number;
  descricao: string;
}

@Component({
  selector: 'app-diretrizes-pee-page',
  standalone: true,
  imports: [Breadcrumb, PageHero],
  templateUrl: './diretrizes-pee-page.html',
  styleUrl: './diretrizes-pee-page.scss',
})
export class DiretrizesPeePage {
  breadcrumbData = [
    { label: 'Início', link: '/' },
    { label: 'Fique por dentro', link: '/fique-por-dentro' },
    { label: 'Diretrizes PEE' },
  ];

  diretrizes: DiretrizItem[] = [
    {
      id: 1,
      descricao:
        'Instituição de uma abordagem sistêmica no planejamento das políticas educacionais.',
    },
    {
      id: 2,
      descricao:
        'Fortalecimento da intersetorialidade como princípio estruturante das ações governamentais.',
    },
    {
      id: 3,
      descricao:
        'Promoção do desenvolvimento social, cultural e econômico, de forma articulada às políticas educacionais.',
    },
    {
      id: 4,
      descricao:
        'Consolidação da pactuação federativa na coordenação, implementação e acompanhamento dos planos decenais de educação.',
    },
    {
      id: 5,
      descricao:
        'Equilíbrio entre as responsabilidades dos entes federativos e a adequada alocação dos recursos.',
    },
    {
      id: 6,
      descricao:
        'Garantia do pluralismo de ideias e de concepções pedagógicas no âmbito das políticas educacionais.',
    },
    {
      id: 7,
      descricao:
        'Adoção da qualidade e da equidade como princípios orientadores da ação governamental em educação.',
    },
    {
      id: 8,
      descricao:
        'Realização de análise sistemática dos processos e resultados educacionais, com fundamento no uso de evidências para a formulação e o aprimoramento das políticas educacionais.',
    },
    {
      id: 9,
      descricao:
        'Integração do monitoramento e da avaliação aos processos de planejamento, execução e revisão das políticas educacionais.',
    },
    {
      id: 10,
      descricao:
        'Promoção, proteção e defesa dos direitos humanos no âmbito das políticas educacionais.',
    },
  ];
}
