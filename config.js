/**
 * ============================================================================
 * CONFIGURAÇÃO DO PORTFÓLIO — PEDRO DOS ANJOS
 * ============================================================================
 * Edite este arquivo para atualizar informações pessoais, projetos em destaque,
 * tecnologias, estudos e classificação de repositórios.
 */

window.PORTFOLIO_CONFIG = {
  githubUsername: 'PedroAnjosPS',

  profile: {
    displayName: 'Pedro dos Anjos',
    fullName: 'Pedro Henrique dos Anjos Pereira Sanches',
    role: 'Desenvolvedor Back-end · Java & Spring Boot',
    statusText: 'Estagiário de Suporte N2 na Consumer',
    location: 'São José do Rio Preto, SP',
    avatarFallback: 'https://avatars.githubusercontent.com/u/157439348?v=4',
    heroTag: 'PORTFÓLIO · 2026',
    heroBio:
      'Técnico em Desenvolvimento de Sistemas pela ETEC e graduando em Informática para Negócios na Fatec Rio Preto. Desenvolvo APIs em Java e Spring Boot, sistemas full-stack e bancos de dados relacionais, sempre buscando entender o problema real antes de escrever o código.',
    aboutParagraphs: [
      'Comecei na área de tecnologia no curso técnico em Desenvolvimento de Sistemas da ETEC, onde desenvolvi em equipe o Yume (PHP e MySQL), e hoje curso Informática para Negócios na Fatec Rio Preto. Meu foco principal é back-end com Java, Spring Boot, JPA/Hibernate e bancos relacionais, além de projetos full-stack como o Sebo do João e estudos em C#, JavaScript e GameMaker.',
      'Atualmente atuo como estagiário de Suporte N2 na Consumer, o que me coloca em contato diário com sistemas reais em produção e regras de negócio — experiência que ajuda bastante na forma como penso e estruturo meu código.',
      'Quando não estou programando, meus passatempos preferidos são jogar videogames (gosto tanto de jogos retrô quanto modernos), ler, desenhar e assistir a filmes e séries.'
    ],
    coreStack: ['Java', 'Spring Boot', 'JPA / Hibernate', 'SQL Server', 'PostgreSQL', 'C#', 'PHP'],
    email: 'phpsanches@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pedro-henrique-dos-anjos-pereira-sanches-796686351',
    github: 'https://github.com/PedroAnjosPS'
  },

  playerCardStats: [
    { label: 'Formação', value: 'ETEC + Fatec Rio Preto' },
    { label: 'Atuação atual', value: 'Estagiário de Suporte N2 · Consumer' },
    { label: 'Foco principal', value: 'Java, Spring Boot, SQL & Full-Stack' },
    { label: 'Localização', value: 'São José do Rio Preto, SP' }
  ],

  /**
   * PROJETOS EM DESTAQUE
   */
  featuredProjects: [
    {
      repoName: 'library-api',
      spineLabel: 'API',
      title: 'Library API',
      area: 'Back-end',
      badge: 'Java · API REST',
      palette: 'cobalt',
      year: '2026',
      tagline: 'API REST de biblioteca em Spring Boot com JPA, PostgreSQL e consultas JPQL.',
      description:
        'Serviço back-end desenvolvido com Spring Boot, Spring Data JPA e PostgreSQL, aplicando separação limpa de camadas, mapeamento relacional e consultas JPQL personalizadas.',
      highlights: [
        'Persistência relacional com JPA/Hibernate e banco PostgreSQL',
        'Consultas customizadas em JPQL e organização em camadas',
        'Base sólida para evolução com validações, segurança e testes'
      ],
      stack: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL'],
      repoUrl: 'https://github.com/PedroAnjosPS/library-api',
      liveUrl: '',
      image: ''
    },
    {
      repoName: 'projeto_interdisciplinar-Sebo_do_Joao',
      spineLabel: 'FULL',
      title: 'Sebo do João',
      area: 'Full-Stack',
      badge: 'Java + Web · Fatec',
      palette: 'crimson',
      year: '2026',
      tagline: 'Projeto acadêmico interdisciplinar full-stack (Fatec Rio Preto) com back-end em Java e front-end web.',
      description:
        'Sistema completo desenvolvido como projeto interdisciplinar na Fatec Rio Preto, integrando lógica de negócio em Java no back-end com interface web em HTML, CSS e JavaScript.',
      highlights: [
        'Arquitetura full-stack unindo back-end Java e interface web completa',
        'Desenvolvido para um cenário real de gestão de sebo de livros',
        'Integração entre disciplinas de desenvolvimento e negócios'
      ],
      stack: ['Java', 'HTML5', 'CSS3', 'JavaScript'],
      repoUrl: 'https://github.com/PedroAnjosPS/projeto_interdisciplinar-Sebo_do_Joao',
      liveUrl: '',
      image: ''
    },
    {
      repoName: 'projetoTCC_Etec_Yume_2024',
      spineLabel: 'TCC',
      title: 'Yume (TCC ETEC)',
      area: 'Full-Stack',
      badge: 'PHP + MySQL · Equipe',
      palette: 'orange',
      year: '2024',
      tagline: 'Site de classificação e listagem de animes feito em equipe no TCC da ETEC.',
      description:
        'Projeto de Conclusão do Técnico em Desenvolvimento de Sistemas (ETEC Philadelpho Gouvêa Netto), construído em grupo de 3 pessoas com back-end PHP, MySQL e front-end completo.',
      highlights: [
        'Desenvolvimento colaborativo em equipe de 3 pessoas do conceito à entrega',
        'Back-end em PHP conectado a banco relacional MySQL',
        'Catálogo dinâmico com páginas de classificação e listagem de animes'
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
      repoUrl: 'https://github.com/PedroAnjosPS/projetoTCC_Etec_Yume_2024',
      liveUrl: '',
      image: ''
    },
    {
      repoName: 'conecferta',
      spineLabel: 'WEB',
      title: 'Conecferta',
      area: 'Front-end',
      badge: 'Web App · Online',
      palette: 'gold',
      year: '2026',
      tagline: 'Vitrine virtual de produtos com links de afiliados do Mercado Livre e Shopee.',
      description:
        'Aplicação web publicada ao vivo no GitHub Pages, focada em descoberta ágil de ofertas e redirecionamento direto para links de afiliados.',
      highlights: [
        'Publicado no GitHub Pages com carregamento rápido',
        'Interface responsiva construída em JavaScript, HTML e CSS puros',
        'Catálogo estruturado para facilitar manutenção e atualização de ofertas'
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3', 'GitHub Pages'],
      repoUrl: 'https://github.com/PedroAnjosPS/conecferta',
      liveUrl: 'https://pedroanjosps.github.io/conecferta/',
      image: ''
    },
    {
      repoName: 'management-system-FX',
      spineLabel: 'FX',
      title: 'Management System FX',
      area: 'Back-end',
      badge: 'JavaFX · DAO · JDBC',
      palette: 'cobalt',
      year: '2025',
      tagline: 'Sistema desktop de gestão em JavaFX aplicando padrão DAO, JDBC e expressões lambda.',
      description:
        'Aplicação desktop criada para consolidar Orientação a Objetos, desacoplamento de persistência com padrão DAO sobre JDBC e interface JavaFX.',
      highlights: [
        'Padrão DAO desacoplando acesso ao banco das regras de tela',
        'Integração direta com banco relacional via JDBC',
        'Uso prático de expressões lambda e coleções Java'
      ],
      stack: ['Java', 'JavaFX', 'JDBC', 'DAO'],
      repoUrl: 'https://github.com/PedroAnjosPS/management-system-FX',
      liveUrl: '',
      image: ''
    },
    {
      repoName: 'BattleTanks',
      spineLabel: 'GAME',
      title: 'BattleTanks',
      area: 'Games & Outros',
      badge: 'GameMaker · GML',
      palette: 'crimson',
      year: '2025',
      tagline: 'Meu primeiro jogo autoral de batalha de tanques criado no GameMaker Studio.',
      description:
        'Projeto autoral desenvolvido no GameMaker Studio: movimentação, colisões, projéteis e lógica de fases escritos em GameMaker Language.',
      highlights: [
        'Lógica de gameplay, colisões e controles escritos em GML',
        'Primeiro jogo desenvolvido do zero como projeto pessoal',
        'Prática de lógica em tempo real fora de sistemas web tradicionais'
      ],
      stack: ['GameMaker', 'GML', 'Lógica de Jogos'],
      repoUrl: 'https://github.com/PedroAnjosPS/BattleTanks',
      liveUrl: '',
      image: ''
    }
  ],

  skills: [
    {
      group: 'Back-end',
      palette: 'cobalt',
      items: ['Java', 'Spring Boot', 'JPA / Hibernate', 'JDBC & DAO', 'C# / .NET', 'PHP']
    },
    {
      group: 'Banco de Dados',
      palette: 'gold',
      items: ['PostgreSQL', 'SQL Server (T-SQL)', 'MySQL', 'MongoDB', 'JPQL']
    },
    {
      group: 'Front-end',
      palette: 'orange',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'JavaFX']
    },
    {
      group: 'Ferramentas',
      palette: 'crimson',
      items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Linux', 'GameMaker']
    }
  ],

  questLog: [
    { status: 'done', label: 'Fundamentos de Java e POO' },
    { status: 'done', label: 'JDBC e padrão DAO' },
    { status: 'done', label: 'APIs REST com Spring Boot' },
    { status: 'current', label: 'JPA / Hibernate avançado (estudando agora)' },
    { status: 'next', label: 'Testes automatizados (JUnit e Mockito)' },
    { status: 'next', label: 'Docker e deploy em nuvem' },
    { status: 'next', label: 'React integrado a APIs Spring' }
  ],

  /**
   * Mapa auditado via GitHub `/languages` com todas as linguagens relevantes de cada repo.
   */
  repoLanguagesAudit: {
    'projeto_interdisciplinar-Sebo_do_Joao': ['Java', 'HTML', 'JavaScript', 'CSS'],
    'projetoTCC_Etec_Yume_2024': ['PHP', 'JavaScript', 'CSS', 'HTML'],
    'springboot-web-crud': ['Java', 'HTML', 'CSS', 'JavaScript', 'Dockerfile'],
    'library-api': ['Java'],
    'produtos-api-spring-boot': ['Java'],
    'management-system-FX': ['Java'],
    'spring-boot-mongo-course': ['Java'],
    'chess-system-java': ['Java'],
    'aulajpamaven': ['Java'],
    'demoDaoJdbc': ['Java'],
    'dio-java-basico': ['Java'],
    'abstraindo-celular-poo': ['C#'],
    'SistemaHospedagemHotel_CSharp': ['C#'],
    'sistema_estacionamento_C-Sharp': ['C#'],
    'cursophp7-dao': ['PHP'],
    'trilha-net-banco-de-dados-desafio': ['TSQL'],
    'conecferta': ['JavaScript', 'CSS', 'HTML'],
    'site-waterlife-aquarismo': ['HTML', 'JavaScript', 'CSS'],
    'calculadora-basica-javascript': ['JavaScript', 'CSS', 'HTML'],
    'html_css': ['HTML', 'CSS'],
    'projeto-login': ['HTML', 'CSS'],
    'projeto_TecBlog': ['HTML', 'CSS'],
    'fundamentos_de_react-LinkedinLearning': ['HTML', 'React'],
    'funcoes_avancadas_JavaScript-LikedinLearning': ['JavaScript', 'HTML'],
    'curso_desenvolvimento_web_udemy_20cursos_20projetos': ['HTML', 'CSS'],
    'projeto-social': ['HTML', 'CSS'],
    'projeto-cordel': ['HTML', 'CSS'],
    'projeto-android': ['HTML', 'CSS'],
    'BattleTanks': ['Game Maker Language'],
    'dashboard-excel-vendas': ['Excel'],
    'dio-lab-open-source': ['Jupyter Notebook']
  },

  repoAreaOverrides: {
    'projeto_interdisciplinar-Sebo_do_Joao': 'Full-Stack',
    'projetoTCC_Etec_Yume_2024': 'Full-Stack',
    'springboot-web-crud': 'Full-Stack',
    'library-api': 'Back-end',
    'produtos-api-spring-boot': 'Back-end',
    'management-system-FX': 'Back-end',
    'spring-boot-mongo-course': 'Back-end',
    'chess-system-java': 'Back-end',
    'aulajpamaven': 'Back-end',
    'demoDaoJdbc': 'Back-end',
    'dio-java-basico': 'Back-end',
    'abstraindo-celular-poo': 'Back-end',
    'SistemaHospedagemHotel_CSharp': 'Back-end',
    'sistema_estacionamento_C-Sharp': 'Back-end',
    'cursophp7-dao': 'Back-end',
    'trilha-net-banco-de-dados-desafio': 'Banco de Dados',
    'conecferta': 'Front-end',
    'site-waterlife-aquarismo': 'Front-end',
    'calculadora-basica-javascript': 'Front-end',
    'html_css': 'Front-end',
    'projeto-login': 'Front-end',
    'projeto_TecBlog': 'Front-end',
    'fundamentos_de_react-LinkedinLearning': 'Front-end',
    'funcoes_avancadas_JavaScript-LikedinLearning': 'Front-end',
    'curso_desenvolvimento_web_udemy_20cursos_20projetos': 'Front-end',
    'projeto-social': 'Front-end',
    'projeto-cordel': 'Front-end',
    'projeto-android': 'Front-end',
    'BattleTanks': 'Games & Outros',
    'dashboard-excel-vendas': 'Games & Outros',
    'dio-lab-open-source': 'Games & Outros'
  },

  /**
   * Repositórios de Front-end verificados com GitHub Pages ativo (HTTP 200).
   * Projetos Back-end / Full-Stack / Banco de Dados não recebem botão "Online".
   */
  verifiedPagesRepos: [
    'conecferta',
    'site-waterlife-aquarismo',
    'calculadora-basica-javascript',
    'projeto-social',
    'projeto-android',
    'projeto-cordel',
    'projeto-login',
    'projeto_TecBlog',
    'html_css',
    'curso_desenvolvimento_web_udemy_20cursos_20projetos'
  ],

  fallbackRepos: [
    {
      name: 'library-api',
      language: 'Java',
      stargazers_count: 0,
      forks_count: 0,
      homepage: '',
      html_url: 'https://github.com/PedroAnjosPS/library-api',
      updated_at: '2026-11-20T00:00:00Z',
      description: 'API REST de biblioteca desenvolvida com Spring Boot, JPA, PostgreSQL e JPQL.'
    },
    {
      name: 'projeto_interdisciplinar-Sebo_do_Joao',
      language: 'Java',
      stargazers_count: 0,
      forks_count: 0,
      homepage: '',
      html_url: 'https://github.com/PedroAnjosPS/projeto_interdisciplinar-Sebo_do_Joao',
      updated_at: '2026-11-15T00:00:00Z',
      description: 'Projeto acadêmico interdisciplinar (Fatec Rio Preto) do Sebo do João.'
    },
    {
      name: 'projetoTCC_Etec_Yume_2024',
      language: 'PHP',
      stargazers_count: 0,
      forks_count: 0,
      has_pages: false,
      homepage: '',
      html_url: 'https://github.com/PedroAnjosPS/projetoTCC_Etec_Yume_2024',
      updated_at: '2024-12-01T00:00:00Z',
      description: 'TCC do técnico em Desenvolvimento de Sistemas (ETEC): site de listagem de animes.'
    },
    {
      name: 'conecferta',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      has_pages: true,
      homepage: 'https://pedroanjosps.github.io/conecferta/',
      html_url: 'https://github.com/PedroAnjosPS/conecferta',
      updated_at: '2026-11-18T00:00:00Z',
      description: 'Vitrine virtual de produtos com links de afiliados do Mercado Livre e Shopee.'
    },
    {
      name: 'site-waterlife-aquarismo',
      language: 'HTML',
      stargazers_count: 1,
      forks_count: 0,
      has_pages: true,
      homepage: 'https://pedroanjosps.github.io/site-waterlife-aquarismo/',
      html_url: 'https://github.com/PedroAnjosPS/site-waterlife-aquarismo',
      updated_at: '2025-11-01T00:00:00Z',
      description: 'Site da loja Waterlife Aquarismo.'
    },
    {
      name: 'BattleTanks',
      language: 'Game Maker Language',
      stargazers_count: 1,
      forks_count: 0,
      homepage: '',
      html_url: 'https://github.com/PedroAnjosPS/BattleTanks',
      updated_at: '2025-10-01T00:00:00Z',
      description: 'First game project made with GameMaker Studio - Battle Tanks'
    },
    {
      name: 'trilha-net-banco-de-dados-desafio',
      language: 'TSQL',
      stargazers_count: 0,
      forks_count: 0,
      homepage: '',
      html_url: 'https://github.com/PedroAnjosPS/trilha-net-banco-de-dados-desafio',
      updated_at: '2025-10-20T00:00:00Z',
      description: 'Desafio da Formação .NET Developer da DIO — Consultas Relacionais no SQL Server.'
    }
  ]
};
