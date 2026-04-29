import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page';
import { FiquePorDentroLayout } from './pages/fiquepordentro/fique-por-dentro-layout/fique-por-dentro-layout';
import { FiquePorDentroHomePage } from './pages/fiquepordentro/fique-por-dentro-home-page/fique-por-dentro-home-page';
import { SobrePEEPage } from './pages/fiquepordentro/o-que-e-pee-page/o-que-e-pee-page';
import { EstruturaPeePage } from './pages/fiquepordentro/estrutura-pee-page/estrutura-pee-page';
import { DiretrizesPeePage } from './pages/fiquepordentro/diretrizes-pee-page/diretrizes-pee-page';
import { MetodologiaHomePage } from './pages/fiquepordentro/metodologia/metodologia-home-page/metodologia-home-page';
import { Etapa1Page } from './pages/fiquepordentro/metodologia/etapa-1-page/etapa-1-page';
import { Etapa2Page } from './pages/fiquepordentro/metodologia/etapa-2-page/etapa-2-page';
import { Etapa3Page } from './pages/fiquepordentro/metodologia/etapa-3-page/etapa-3-page';
import { Etapa4Page } from './pages/fiquepordentro/metodologia/etapa-4-page/etapa-4-page';
import { RelatorioPage } from './pages/relatorio-page/relatorio-page';
import { DiagnosticoPage } from './pages/diagnostico-page/diagnostico-page';
import { ArquivosPage } from './pages/arquivos-page/arquivos-page';
import { OpiniaoPage } from './pages/opiniao-page/opiniao-page';
import { FaqPage } from './pages/faq-page/faq-page';
import { LivePage } from './pages/live-page/live-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
  },
  {
    path: 'fique-por-dentro',
    component: FiquePorDentroLayout,
    children: [
      {
        path: '',
        component: FiquePorDentroHomePage,
      },
      {
        path: 'sobre-pee',
        component: SobrePEEPage,
      },
      {
        path: 'estrutura-pee',
        component: EstruturaPeePage,
      },
      {
        path: 'diretrizes-pee',
        component: DiretrizesPeePage,
      },
      {
        path: 'metodologia',
        component: MetodologiaHomePage,
      },
      {
        path: 'metodologia/etapa-1',
        component: Etapa1Page,
      },
      {
        path: 'metodologia/etapa-2',
        component: Etapa2Page,
      },
      {
        path: 'metodologia/etapa-3',
        component: Etapa3Page,
      },
      {
        path: 'metodologia/etapa-4',
        component: Etapa4Page,
      },
    ],
  },
  {
    path: 'relatorio',
    component: RelatorioPage,
  },
  {
    path: 'diagnostico',
    component: DiagnosticoPage,
  },
  {
    path: 'arquivos',
    component: ArquivosPage,
  },
  {
    path: 'live',
    component: LivePage,
  },
  {
    path: 'opiniao',
    component: OpiniaoPage,
  },
  {
    path: 'faq',
    component: FaqPage,
  },
];
