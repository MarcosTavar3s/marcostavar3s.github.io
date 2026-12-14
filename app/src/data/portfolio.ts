export type Locale = 'pt-BR' | 'en'

export interface ProjectItem {
  id: string
  title: string
  category: string
  period: string
  description: string
  tags: string[]
  url: string
  linkLabel: string
}

export interface TimelineItem {
  id: string
  label: string
  title: string
  detail: string
}

export interface PortfolioContent {
  meta: {
    title: string
    description: string
  }
  nav: {
    ariaLabel: string
    projects: string
    timeline: string
    contact: string
    languageSwitcherAriaLabel: string
  }
  profile: {
    name: string
    shortName: string
    role: string
    tagline: string
    bio: string
    location: string
    githubUrl: string
    githubHandle: string
    email: string
  }
  hero: {
    githubLabel: string
    contactLabel: string
    skillsAriaLabel: string
  }
  skills: readonly string[]
  projectsSection: {
    title: string
    viewAllLabel: string
  }
  projects: readonly ProjectItem[]
  timelineSection: {
    title: string
  }
  timeline: readonly TimelineItem[]
  contactSection: {
    title: string
    description: string
    sendEmailLabel: string
    copyEmailLabel: string
    copiedLabel: string
  }
  footer: {
    githubLabel: string
  }
}

const baseProfile = {
  name: 'Marcos Aurélio Tavares Filho',
  shortName: 'Marcos Aurélio',
  githubUrl: 'https://github.com/MarcosTavar3s',
  githubHandle: 'github.com/MarcosTavar3s',
  email: 'maurelio1411@gmail.com',
} as const

export const portfolioContent: Record<Locale, PortfolioContent> = {
  'pt-BR': {
    meta: {
      title: 'Marcos Aurélio Tavares Filho — Portfólio',
      description:
        'Portfólio de Marcos Aurélio Tavares Filho — Visão Computacional, Inteligência Artificial e Internet das Coisas (UFRN / IFRN).',
    },
    nav: {
      ariaLabel: 'Navegação principal',
      projects: 'Projetos',
      timeline: 'Trajetória',
      contact: 'Contato',
      languageSwitcherAriaLabel: 'Selecionar idioma',
    },
    profile: {
      ...baseProfile,
      role: 'Visão Computacional · Inteligência Artificial · Internet das Coisas',
      tagline: 'Hardware que sente, IA que pensa e web que conecta.',
      bio: 'Graduando em Engenharia da Computação na UFRN e técnico em Mecatrônica pelo IFRN. Atuo no desenvolvimento de algoritmos de visão computacional e inteligência artificial aplicada à saúde e projetos de Internet das Coisas.',
      location: 'Natal, RN · UFRN',
    },
    hero: {
      githubLabel: 'GitHub',
      contactLabel: 'Contato',
      skillsAriaLabel: 'Áreas e tecnologias',
    },
    skills: [
      'Visão Computacional',
      'Inteligência Artificial Aplicada',
      'Python',
      'IoT',
      'Eletrônica',
    ],
    projectsSection: {
      title: 'Projetos & Publicações',
      viewAllLabel: 'Ver todos no GitHub',
    },
    projects: [
      {
        id: 'nuplam-iot',
        title: 'NUPLAM+DIGITAL · Automação & IoT',
        category: 'IoT · PD&I · IMD/UFRN',
        period: '2026',
        description:
          'Desenvolvimento de sistemas de controle, automação e Internet das Coisas (IoT) em projeto de PD&I do Instituto Metrópole Digital voltado ao NUPLAM/UFRN.',
        tags: ['IoT', 'Automação', 'Sistemas Embarcados'],
        url: 'https://portal.imd.ufrn.br/',
        linkLabel: 'IMD / UFRN',
      },
      {
        id: 'natal-nicu',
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
        id: 'neonatal-respiratory-ai',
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
        id: 'esmarn-site',
        title: 'Site da ESMARN',
        category: 'Web · ESMARN / TJRN',
        period: '2025 - 2026',
        description:
          'Desenvolvimento e manutenção do site institucional da Escola da Magistratura do Rio Grande do Norte (ESMARN / TJRN), reunindo cursos, notícias e informações acadêmicas.',
        tags: ['Web', 'Portal Institucional', 'ESMARN'],
        url: 'https://www.esmarn.tjrn.jus.br/',
        linkLabel: 'Acessar site',
      },
    ],
    timelineSection: {
      title: 'Trajetória',
    },
    timeline: [
      {
        id: 'research',
        label: 'Pesquisa',
        title: 'IA & Visão Computacional Aplicada à Saúde — UFRN',
        detail:
          'Coautoria no dataset clínico NatalNICU (PhysioNet), publicação no Journal of Perinatology e atuação em projetos de Automação e IoT (NUPLAM+DIGITAL) no IMD/UFRN.',
      },
      {
        id: 'experience',
        label: 'Experiência',
        title: 'Estagiário de TI — ESMARN / TJRN',
        detail:
          'Atuação técnica no desenvolvimento e manutenção do site institucional da Escola da Magistratura do Rio Grande do Norte (ESMARN).',
      },
      {
        id: 'award',
        label: 'Destaque',
        title: 'Jovem Embaixador — Embaixada dos EUA (2022)',
        detail:
          'Selecionado nacionalmente pelo IFRN para intercâmbio nos Estados Unidos, representando o projeto de extensão IF Meetings.',
      },
      {
        id: 'education',
        label: 'Formação',
        title: 'Engenharia da Computação (UFRN) & Mecatrônica (IFRN)',
        detail:
          'Graduação em andamento na Universidade Federal do Rio Grande do Norte e curso técnico integrado pelo IFRN – Campus Parnamirim.',
      },
    ],
    contactSection: {
      title: 'Contato',
      description:
        'Aberto a colaborações em pesquisa, visão computacional, inteligência artificial e Internet das Coisas.',
      sendEmailLabel: 'Enviar e-mail',
      copyEmailLabel: 'Copiar e-mail',
      copiedLabel: 'Copiado',
    },
    footer: {
      githubLabel: 'GitHub',
    },
  },
  en: {
    meta: {
      title: 'Marcos Aurélio Tavares Filho — Portfolio',
      description:
        'Portfolio of Marcos Aurélio Tavares Filho — Computer Vision, Artificial Intelligence, and Internet of Things (UFRN / IFRN).',
    },
    nav: {
      ariaLabel: 'Main navigation',
      projects: 'Projects',
      timeline: 'Background',
      contact: 'Contact',
      languageSwitcherAriaLabel: 'Select language',
    },
    profile: {
      ...baseProfile,
      role: 'Computer Vision · Artificial Intelligence · Internet of Things',
      tagline: 'Hardware that senses, AI that thinks, and web that connects.',
      bio: 'Computer Engineering undergraduate at UFRN and Mechatronics technician from IFRN. Focused on developing computer vision and artificial intelligence algorithms applied to healthcare, as well as Internet of Things projects.',
      location: 'Natal, RN, Brazil · UFRN',
    },
    hero: {
      githubLabel: 'GitHub',
      contactLabel: 'Contact',
      skillsAriaLabel: 'Areas and technologies',
    },
    skills: [
      'Computer Vision',
      'Applied Artificial Intelligence',
      'Python',
      'IoT',
      'Electronics',
    ],
    projectsSection: {
      title: 'Projects & Publications',
      viewAllLabel: 'View all on GitHub',
    },
    projects: [
      {
        id: 'nuplam-iot',
        title: 'NUPLAM+DIGITAL · Automation & IoT',
        category: 'IoT · R&D · IMD/UFRN',
        period: '2026',
        description:
          'Development of control, automation, and Internet of Things (IoT) systems in an IMD/UFRN R&D project supporting NUPLAM (Center for Food and Drug Research).',
        tags: ['IoT', 'Automation', 'Embedded Systems'],
        url: 'https://portal.imd.ufrn.br/',
        linkLabel: 'IMD / UFRN',
      },
      {
        id: 'natal-nicu',
        title: 'NatalNICU',
        category: 'Dataset · PhysioNet',
        period: '2026',
        description:
          'Clinical dataset with 3,079 frames from 41 preterm newborns, featuring facial anonymization and 17 annotated keypoints for neonatal ICU research.',
        tags: ['Healthcare AI', 'COCO / YOLO', 'PhysioNet'],
        url: 'https://doi.org/10.13026/2wx5-1557',
        linkLabel: 'DOI 10.13026/2wx5-1557',
      },
      {
        id: 'neonatal-respiratory-ai',
        title: 'AI in Neonatal Respiratory Assessment',
        category: 'Article · Journal of Perinatology',
        period: '2026',
        description:
          'Co-author of a scoping review on artificial intelligence and digital technologies applied to neonatal respiratory assessment (UFRN / FCMMG).',
        tags: ['Digital Health', 'Scoping Review', 'Neonatology'],
        url: 'https://doi.org/10.1038/s41372-026-02894-5',
        linkLabel: 'Publication',
      },
      {
        id: 'esmarn-site',
        title: 'ESMARN Website',
        category: 'Web · ESMARN / TJRN',
        period: 'ESMARN',
        description:
          'Development and maintenance of the institutional website for the Rio Grande do Norte Judicial School (ESMARN / TJRN), featuring courses, news, and academic information.',
        tags: ['Web', 'Institutional Portal', 'ESMARN'],
        url: 'https://www.esmarn.tjrn.jus.br/',
        linkLabel: 'Visit website',
      },
    ],
    timelineSection: {
      title: 'Background',
    },
    timeline: [
      {
        id: 'research',
        label: 'Research',
        title: 'AI & Computer Vision Applied to Healthcare — UFRN',
        detail:
          'Co-author of the NatalNICU clinical dataset (PhysioNet), publication in the Journal of Perinatology, and R&D work in Automation and IoT (NUPLAM+DIGITAL) at IMD/UFRN.',
      },
      {
        id: 'experience',
        label: 'Experience',
        title: 'IT Intern — ESMARN / TJRN',
        detail:
          'Technical work on the development and maintenance of the institutional website of the Rio Grande do Norte Judicial School (ESMARN).',
      },
      {
        id: 'award',
        label: 'Award',
        title: 'Youth Ambassador — U.S. Embassy (2022)',
        detail:
          'Nationally selected through IFRN for an exchange program in the United States, representing the IF Meetings extension project.',
      },
      {
        id: 'education',
        label: 'Education',
        title: 'Computer Engineering (UFRN) & Mechatronics (IFRN)',
        detail:
          'Undergraduate degree in progress at the Federal University of Rio Grande do Norte and integrated technical diploma from IFRN – Parnamirim Campus.',
      },
    ],
    contactSection: {
      title: 'Contact',
      description:
        'Open to collaborations in research, computer vision, artificial intelligence, and Internet of Things.',
      sendEmailLabel: 'Send email',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Copied',
    },
    footer: {
      githubLabel: 'GitHub',
    },
  },
}
