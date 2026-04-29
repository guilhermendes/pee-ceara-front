import type { BreadcrumbItem } from '../../../../components/breadcrumb/breadcrumb';

export type ModalId = 'comissao-intersetorial' | 'subcomissoes' | 'cronograma-atividades';

export type ResultadoCard =
  | {
      type: 'modal';
      id: ModalId;
      icon: string;
      titleLines: string[];
      ctaLabel: string;
    }
  | {
      type: 'link';
      href: string;
      icon: string;
      titleLines: string[];
      ctaLabel: string;
    };

type BaseModalContent = {
  id: ModalId;
  titulo: string;
  descricao: string;
};

export type ListModalContent = BaseModalContent & {
  type: 'list';
  itens: string[];
};

export type GroupedTableRow = {
  subcomissao: string;
  tematica: string;
  objetivo: string;
  instituicoes?: string[];
  instituicoesRowspan?: number;
};

export type GroupedTableModalContent = BaseModalContent & {
  type: 'grouped-table';
  caption: string;
  columns: [string, string, string, string];
  rows: GroupedTableRow[];
  note?: string;
};

export type SimpleTableModalContent = BaseModalContent & {
  type: 'simple-table';
  caption: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
  note?: string;
};

export type ModalContent = ListModalContent | GroupedTableModalContent | SimpleTableModalContent;

export const ETAPA_1_BREADCRUMB: BreadcrumbItem[] = [
  { label: 'Início', link: '/' },
  { label: 'Fique por dentro', link: '/fique-por-dentro' },
  { label: 'Metodologia', link: '/fique-por-dentro/metodologia' },
  { label: '1º Etapa' },
];

export const ETAPA_1_RESULTADO_CARDS: ResultadoCard[] = [
  {
    type: 'modal',
    id: 'comissao-intersetorial',
    icon: 'groups',
    titleLines: ['Comissão', 'Intersetorial'],
    ctaLabel: 'Exibir',
  },
  {
    type: 'modal',
    id: 'subcomissoes',
    icon: 'account_tree',
    titleLines: ['Subcomissões'],
    ctaLabel: 'Exibir',
  },
  {
    type: 'modal',
    id: 'cronograma-atividades',
    icon: 'calendar_month',
    titleLines: ['Cronograma de', 'Atividades'],
    ctaLabel: 'Exibir',
  },
  {
    type: 'link',
    href: '',
    icon: 'moving',
    titleLines: ['Cronograma das', 'etapas'],
    ctaLabel: 'Acessar',
  },
];

export const ETAPA_1_MODAL_CONTENT: Record<ModalId, ModalContent> = {
  'comissao-intersetorial': {
    id: 'comissao-intersetorial',
    type: 'list',
    titulo: 'PEE Comissão Intersetorial',
    descricao: 'Instituições que compõem a comissão intersetorial da etapa.',
    itens: [
      'PEE_COMISSÃO_INTERSETORIAL',
      'Comissão de Educação da Assembleia Legislativa - CEAL',
      'Conselho Estadual de Educação - CEE',
      'Fórum Estadual de Educação - FEE',
      'Secretaria da Educação do Estado do Ceará - SEDUC',
      'Conselhos Municipais de Educação - UNCME',
      'União Nacional dos Dirigentes Municipais de Educação - UNDIME',
      'Secretaria de Ciência, Tecnologia e Educação Superior - SECITECE',
    ],
  },
  subcomissoes: {
    id: 'subcomissoes',
    type: 'grouped-table',
    titulo: 'PEE Subcomissões',
    descricao:
      'Estrutura temática, objetivos e instituições participantes da etapa de subcomissões.',
    caption: 'PEE_SUBCOMISSÕES',
    columns: ['Subcomissão', 'Temática', 'Objetivos', 'Instituições Participantes'],
    rows: [
      {
        subcomissao: '1',
        tematica: '1 Acesso à Educação infantil',
        objetivo:
          'Objetivo 1 - Ampliar a oferta de matrículas em creche e universalizar a pré-escola.',
        instituicoesRowspan: 2,
        instituicoes: [
          'Comitê Ceará da Campanha Nacional pelo Direito à Educação',
          'Fórum de Educação e Diversidade Étnico-racial do Estado do Ceará - ERER',
          'Secretaria Municipal da Educação - SME + Fórum de Educação Infantil do Ceará - FEIC',
          'Seduc: Coeps',
          'Sugestões: Centro de Defesa da Criança e do Adolescente do Ceará - CEDECA; Secretaria da Proteção Social - SPS; Secretaria das Cidades; Sindicato dos Estabelecimentos de Educação e Ensino da Livre Iniciativa do Estado do Ceará - Sinepe',
        ],
      },
      {
        subcomissao: '1',
        tematica: '2 Qualidade da Educação Infantil',
        objetivo: 'Objetivo 2 - Garantir a qualidade da oferta de educação infantil.',
      },
      {
        subcomissao: '2',
        tematica: '3 Alfabetização',
        objetivo:
          'Objetivo 3 - Assegurar a alfabetização, ao final do segundo ano do ensino fundamental, a todas as crianças, em todas as modalidades educacionais, com redução de desigualdades e inclusão.',
        instituicoesRowspan: 2,
        instituicoes: [
          'Central Única dos Trabalhadores - CUT/CE',
          'EEFM Monsenhor André Viana Camurça',
          'Federação dos Trabalhadores no Serviço Público Municipal do Estado do Ceará - Fetamce',
          'Fórum de Educação de Jovens e Adultos do Ceará - FEJA',
          'Fórum de Educação e Diversidade Étnico-racial do Estado do Ceará - ERER',
          'Fórum de Educação Infantil do Ceará - FEIC',
          'Instituto Federal de Educação, Ciência e Tecnologia do Ceará - IFCE',
          'União Nacional dos Dirigentes Municipais de Educação do Ceará - Undime',
          'Seduc: Cogem',
        ],
      },
      {
        subcomissao: '2',
        tematica: '11 Educação de Jovens, Adultos e Idosos',
        objetivo:
          'Objetivo 11 - Assegurar a alfabetização e ampliar a conclusão da educação básica para todos os jovens, adultos e idosos.',
      },
      {
        subcomissao: '3',
        tematica: '4 - Acesso, trajetória e conclusão no ensino fundamental e no ensino médio',
        objetivo:
          'Objetivo 4 - Assegurar que crianças, adolescentes e jovens em idade escolar obrigatória concluam o ensino fundamental e o ensino médio na idade regular, em todas as modalidades educacionais, com redução de desigualdades e inclusão.',
        instituicoesRowspan: 2,
        instituicoes: [
          'Comitê Ceará da Campanha Nacional pelo Direito à Educação',
          'Central Única dos Trabalhadores - CUT/CE',
          'Fórum de Educação de Jovens e Adultos do Ceará - FEJA',
          'Fórum de Educação e Diversidade Étnico-racial do Estado do Ceará - ERER',
          'Organização dos Professores Indígenas do Ceará - Oprince',
          'Sindicato dos Estabelecimentos de Educação e Ensino da Livre Iniciativa do Estado do Ceará - Sinepe',
          'Universidade da Integração Internacional da Lusofonia Afro-Brasileira - Unilab',
          'Associação Nacional de Política e Administração da Educação - Anpae (Seção Ceará)',
          'Seduc: Coad; Cogem; Coeps; Coded/CED',
        ],
      },
      {
        subcomissao: '3',
        tematica: '5 - Aprendizagem no ensino fundamental e no ensino médio',
        objetivo:
          'Objetivo 5 - Garantir a aprendizagem dos estudantes no ensino fundamental e no ensino médio, em todas as modalidades educacionais, com redução de desigualdades e inclusão.',
      },
      {
        subcomissao: '4',
        tematica: '6 - Educação Integral em tempo Integral',
        objetivo:
          'Objetivo 6 - Ampliar a oferta de educação integral em tempo integral para a rede pública.',
        instituicoes: [
          'Fórum de Educação Infantil do Ceará - FEIC',
          'Sindicato dos Estabelecimentos de Educação e Ensino da Livre Iniciativa do Estado do Ceará - Sinepe',
          'União Nacional dos Dirigentes Municipais de Educação do Ceará - Undime',
          'Seduc: Coeti; Cogem',
          'Sugestões: Fórum de Educação Infantil do Ceará - FEIC',
        ],
      },
      {
        subcomissao: '5',
        tematica: '7 - Conectividade; Educação para as Tecnologias e Cidadania Digital',
        objetivo:
          'Objetivo 7 - Promover a educação digital para o uso crítico, reflexivo e ético das tecnologias da informação e da comunicação para o exercício da cidadania.',
        instituicoes: [
          'Sindicato dos Estabelecimentos de Educação e Ensino da Livre Iniciativa do Estado do Ceará - Sinepe',
          'Instituto Federal de Educação, Ciência e Tecnologia do Ceará - IFCE',
          'Universidade Estadual Vale do Acaraú - UVA',
          'Universidade Federal do Cariri - UFCA',
          'Universidade Federal do Ceará - UFC',
          'Universidade Estadual do Ceará - UECE',
          'Instituto Anjos Digitais',
          'Seduc: Formace; Coesc; Cogem; Coded/CED',
        ],
      },
      {
        subcomissao: '6',
        tematica: '8 - Sustentabilidade Socioambiental',
        objetivo:
          'Objetivo 8 - Promover a educação ambiental e o enfrentamento das mudanças do clima em todos os estabelecimentos de ensino.',
        instituicoes: [
          'Secretaria do Meio Ambiente e Mudança do Clima do Ceará - Sema',
          'Seduc: Coeps; Copem',
        ],
      },
    ],
    note: 'O conteúdo foi organizado em formato de tabela dentro do modal para facilitar leitura, navegação e responsividade.',
  },
  'cronograma-atividades': {
    id: 'cronograma-atividades',
    type: 'simple-table',
    titulo: 'Cronograma de Reuniões',
    descricao:
      'Cronograma de reuniões da comissão intersetorial de elaboração do novo Plano Estadual de Educação (2026-2036).',
    caption:
      'CRONOGRAMA DE REUNIÕES DA COMISSÃO INTERSETORIAL DE ELABORAÇÃO DO NOVO PLANO ESTADUAL DE EDUCAÇÃO (2026-2036)',
    columns: ['Data', 'Formato', 'Local', 'Horário'],
    rows: [
      ['12/01/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['26/01/26', 'ON-LINE', 'MEET', '14h'],
      ['09/02/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['23/02/26', 'ON-LINE', 'MEET', '14h'],
      ['09/03/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['23/03/26', 'ON-LINE', 'MEET', '14h'],
      ['06/04/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['20/04/26', 'ON-LINE', 'MEET', '14h'],
      ['04/05/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['18/05/26', 'ON-LINE', 'MEET', '14h'],
      ['01/06/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['15/06/26', 'ON-LINE', 'MEET', '14h'],
      ['29/06/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['10/08/26', 'ON-LINE', 'MEET', '14h'],
      ['24/08/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['08/09/2024 (terça-feira)', 'ON-LINE', 'MEET', '14h'],
      ['21/09/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['05/10/26', 'ON-LINE', 'MEET', '14h'],
      ['19/10/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['03/11/2026 (terça-feira)', 'ON-LINE', 'MEET', '14h'],
      ['16/11/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['30/11/26', 'ON-LINE', 'MEET', '14h'],
      ['14/12/26', 'PRESENCIAL', 'SEDUC', '14h'],
      ['28/12/26', 'ON-LINE', 'MEET', '14h'],
    ],
  },
};
