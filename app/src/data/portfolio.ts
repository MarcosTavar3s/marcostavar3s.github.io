export interface ProjectItem {
  title: string
  category: string
  period: string
  description: string
  tags: string[]
  url: string
  linkLabel: string
}

export interface TimelineItem {
  label: string
  title: string
  detail: string
}

export const profile = {
  name: 'Marcos Aurélio Tavares Filho',
  shortName: 'Marcos Aurélio',
  role: 'Visão Computacional · Desenvolvimento Web · Eletrônica',
  tagline: 'Hardware que sente, IA que pensa e web que conecta.',
  bio: 'Graduando em Ciência da Computação na UFRN e técnico em Mecatrônica pelo IFRN. Atuo no desenvolvimento de sistemas web, visão computacional aplicada à saúde e projetos de eletrônica.',
  location: 'Natal / Parnamirim, RN · UFRN',
  githubUrl: 'https://github.com/MarcosTavar3s',
  githubHandle: 'github.com/MarcosTavar3s',
  email: 'maurelio1411@gmail.com',
} as const

export const skills: readonly string[] = [
  'Visão Computacional',
  'Inteligência Artificial',
  'React & Next.js',
  'TypeScript',
  'Python',
  'Eletrônica & Mecatrônica',
]

export const projects: readonly ProjectItem[] = [
  {
    title: 'NeoLabel',
    category: 'Software · Pesquisa',
    period: '2026',
    description:
      'Ferramenta open-source para anotação de keypoints em vídeo voltada à estimativa de pose neonatal e experimental, com exportação nos formatos COCO e YOLO.',
    tags: ['Visão Computacional', 'Pose Estimation', 'Open Source'],
    url: 'https://doi.org/10.13026/2wx5-1557',
    linkLabel: 'PhysioNet',
  },
  {
    title: 'NatalNICU',
    category: 'Dataset · PhysioNet',
    period: '2026',
    description:
      'Dataset clínico com 3.079 quadros de 41 recém-nascidos pré-termo, anonimização facial e 17 keypoints anotados para pesquisa em UTI neonatal.',
    tags: ['IA em Saúde', 'COCO / YOLO', 'PhysioNet'],
    url: 'https://doi.org/10.13026/2wx5-1557',
    linkLabel: 'DOI 10.13026/2wx5-1557',
  },
  {
    title: 'IA na Avaliação Respiratória Neonatal',
    category: 'Artigo · Journal of Perinatology',
    period: '2026',
    description:
      'Coautor da revisão de escopo sobre inteligência artificial e tecnologias digitais aplicadas à avaliação respiratória neonatal (UFRN / FCMMG).',
    tags: ['Saúde Digital', 'Revisão', 'Neonatologia'],
    url: 'https://doi.org/10.1038/s41372-026-02894-5',
    linkLabel: 'Publicação',
  },
  {
    title: 'BerryShop',
    category: 'Web · GitHub',
    period: 'Next.js',
    description:
      'Aplicação web construída com Next.js, disponível publicamente no GitHub.',
    tags: ['Next.js', 'Web', 'GitHub'],
    url: 'https://github.com/MarcosTavar3s/BerryShop',
    linkLabel: 'Repositório',
  },
]

export const timeline: readonly TimelineItem[] = [
  {
    label: 'Pesquisa',
    title: 'IA & Visão Computacional Aplicada à Saúde — UFRN',
    detail:
      'Desenvolvimento do NeoLabel, coautoria no dataset NatalNICU (PhysioNet) e publicação no Journal of Perinatology, além de participação no ecossistema IMD/UFRN.',
  },
  {
    label: 'Experiência',
    title: 'Estagiário de TI — ESMARN / TJRN',
    detail:
      'Atuação técnica na implementação e estruturação da nova Biblioteca Digital do Tribunal de Justiça do Rio Grande do Norte.',
  },
  {
    label: 'Destaque',
    title: 'Jovem Embaixador — Embaixada dos EUA (2022)',
    detail:
      'Selecionado nacionalmente pelo IFRN para intercâmbio nos Estados Unidos, representando o projeto de extensão IF Meetings.',
  },
  {
    label: 'Formação',
    title: 'Ciência da Computação (UFRN) & Mecatrônica (IFRN)',
    detail:
      'Graduação em andamento na Universidade Federal do Rio Grande do Norte e curso técnico integrado pelo IFRN – Campus Parnamirim.',
  },
]
