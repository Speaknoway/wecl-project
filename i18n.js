const WECL_LANG_STORAGE_KEY = "weclLanguage";
const WECL_SUPPORTED_LANGUAGES = ["pt", "en", "es", "ar"];

const WECL_TRANSLATIONS = {
  pt: {
    languageLabel: "Idioma",
    languageNames: {
      pt: "PT",
      en: "EN",
      es: "ES",
      ar: "AR"
    },
    common: {
      navAbout: "Sobre",
      navCompetitions: "Competições",
      navRankings: "World Combat Rankings",
      navLogin: "Login",
      navRegister: "REGISTRAR",
      headerMenu: "Menu",
      footer: "© WECL - WORLD EXTREME COMBAT LEAGUE — All Rights Reserved",
      authDashboard: "Meu dashboard",
      authCompetitions: "Competições",
      authRankings: "World Combat Rankings",
      authLogout: "Sair"
    },
    pages: {
      "index.html": {
        title: "WECL - WORLD EXTREME COMBAT LEAGUE",
        rules: [
          { selector: ".hero h1", value: "WORLD EXTREME COMBAT LEAGUE" },
          { selector: ".hero p", value: "Junte-se à elite do kickboxing. Participe de competições oficiais, registre seus resultados e suba no World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "ASSOCIAR-SE" },
          { selector: ".hero-buttons a.btn:last-child", value: "VER COMPETIÇÕES" },
          { selector: "#competicoes h2", value: "COMPETIÇÕES" },
          { selector: "#competicoes .subtitle", value: "Inscreva-se nas próximas competições oficiais" },
          { selector: "#competicoes .card:nth-child(1) h3", value: "Campeonato Nacional de Kickboxing 2025" },
          { selector: "#competicoes .card:nth-child(1) p", value: "Campeonato nacional com as melhores categorias de peso." },
          { selector: "#competicoes .card:nth-child(2) h3", value: "Copa Brasil de Kickboxing" },
          { selector: "#competicoes .card:nth-child(2) p", value: "Competição classificatória para eventos internacionais." },
          { selector: "#competicoes .card:nth-child(3) h3", value: "Torneio Internacional Open" },
          { selector: "#competicoes .card:nth-child(3) p", value: "Aberto para todas as categorias e níveis." },
          { selector: "#rankings .subtitle", value: "Classificação geral dos atletas por pontos acumulados" },
          { selector: "#rankings th:nth-child(1)", value: "POSIÇÃO" },
          { selector: "#rankings th:nth-child(2)", value: "ATLETA" },
          { selector: "#rankings th:nth-child(3)", value: "COMPETIÇÕES" },
          { selector: "#rankings th:nth-child(4)", value: "PONTOS" }
        ]
      },
      "sobre.html": {
        title: "WECL - Sobre",
        rules: [
          { selector: "#wecl-sobre > h1.hero2", value: "WECL – World Extreme Combat League" },
          { selector: "#wecl-sobre > p:nth-of-type(1)", type: "html", value: "A <strong>WECL – World Extreme Combat League</strong> é uma federação internacional de lutas criada com o propósito de <strong>fortalecer, organizar e expandir o cenário global das artes marciais</strong>." },
          { selector: "#wecl-sobre > p:nth-of-type(2)", value: "Com uma visão moderna e integrada do esporte, a WECL surge como uma plataforma que conecta atletas, treinadores, organizações e fãs, promovendo o desenvolvimento técnico, a valorização dos competidores e a profissionalização das diversas modalidades de combate." },
          { selector: "#wecl-sobre > h2:nth-of-type(1)", value: "🥊 Missão" },
          { selector: "#wecl-sobre > p:nth-of-type(3)", value: "Promover as artes marciais em nível global, incentivando a prática esportiva com excelência, disciplina e respeito, ao mesmo tempo em que cria oportunidades reais de crescimento para atletas e profissionais do setor." },
          { selector: "#wecl-sobre > h2:nth-of-type(2)", value: "🌐 Atuação" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(1)", value: "Centralização do World Combat Rankings global" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(2)", value: "Realização e chancela de eventos internacionais" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(3)", value: "Integração entre modalidades (kickboxing, muay thai, MMA e outras)" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(4)", value: "Desenvolvimento de cursos e treinamentos na área de segurança" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(5)", value: "Formação de atletas, treinadores e profissionais qualificados" },
          { selector: "#wecl-sobre > h2:nth-of-type(3)", value: "🏆 Visão" },
          { selector: "#wecl-sobre > p:nth-of-type(4)", value: "Tornar-se uma das principais referências mundiais na organização e regulamentação das artes marciais, sendo reconhecida pela credibilidade, inovação e impacto no desenvolvimento do esporte." },
          { selector: "#wecl-sobre > h2:nth-of-type(4)", value: "⚖️ Valores" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(1)", type: "html", value: "<strong>Excelência</strong> – alto nível técnico e organizacional" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(2)", type: "html", value: "<strong>Integridade</strong> – transparência e ética" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(3)", type: "html", value: "<strong>Respeito</strong> – valorização dos atletas e modalidades" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(4)", type: "html", value: "<strong>Inovação</strong> – evolução constante do esporte" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(5)", type: "html", value: "<strong>Disciplina</strong> – base das artes marciais" },
          { selector: "#wecl-sobre > h2:nth-of-type(5)", value: "🚀 Propósito" },
          { selector: "#wecl-sobre > p:nth-of-type(5)", type: "html", value: "Mais do que uma federação, a WECL nasce como um movimento global para <strong>unificar, valorizar e impulsionar as artes marciais</strong>, criando um ecossistema sólido onde competição, educação e desenvolvimento caminham juntos." },
          { selector: "#andre-rouberte > h1.hero2", value: "IDEALIZADOR" },
          { selector: ".idealizador-content h3", value: "Atleta Profissional | Campeão Mundial de Kickboxing | Treinador Internacional" },
          { selector: ".idealizador-content p:nth-of-type(1)", type: "html", value: "André Roberto Rouberte é um dos nomes de destaque das artes marciais no cenário internacional, com uma carreira sólida construída ao longo de mais de duas décadas de dedicação ao <strong>kickboxing</strong>, <strong>muay thai</strong> e <strong>MMA</strong>." },
          { selector: ".idealizador-content p:nth-of-type(2)", type: "html", value: "Reconhecido por sua excelência técnica e versatilidade competitiva, conquistou títulos expressivos em diversas organizações de prestígio mundial, com ênfase na <strong>WAKO (World Association of Kickboxing Organizations)</strong>. Sua trajetória inclui competições e vitórias na Europa, América do Sul e Ásia, consolidando seu nome entre os grandes atletas da modalidade." },
          { selector: "#andre-rouberte > h2:nth-of-type(1)", value: "🏆 Carreira e Conquistas" },
          { selector: "#andre-rouberte > h2:nth-of-type(2)", value: "🎖️ Reconhecimento Internacional" },
          { selector: "#andre-rouberte > p:nth-of-type(1)", type: "html", value: "Pela sua trajetória de excelência e contribuição ao desenvolvimento das artes marciais, André Rouberte foi homenageado com a <strong>The Legends of Sport Medal</strong>, concedida pela união internacional das artes marciais." },
          { selector: "#andre-rouberte > h2:nth-of-type(3)", value: "🥊 Estilo e Filosofia" },
          { selector: "#andre-rouberte > p:nth-of-type(2)", value: "Com um estilo técnico, estratégico e altamente eficiente, André se destacou pela capacidade de competir em alto nível em múltiplas modalidades. Sua abordagem combina disciplina, preparo físico e inteligência tática, características que o tornaram um atleta completo e respeitado internacionalmente." },
          { selector: "#andre-rouberte > h2:nth-of-type(4)", value: "🌍 Atuação Atual" },
          { selector: "#andre-rouberte > p:nth-of-type(3)", value: "Após consolidar sua carreira como atleta, André Roberto Rouberte expandiu sua atuação para além da competição, tornando-se uma referência no desenvolvimento das artes marciais em nível global." },
          { selector: "#andre-rouberte > p:nth-of-type(4)", type: "html", value: "Atualmente, atua como <strong>treinador internacional</strong> e <strong>mentor</strong>, compartilhando sua experiência com atletas e profissionais da área, contribuindo para a formação de novos talentos." },
          { selector: "#andre-rouberte > p:nth-of-type(5)", type: "html", value: "É também o idealizador da <strong>WECL</strong>, com o objetivo de fortalecer, profissionalizar e expandir o cenário esportivo mundial." },
          { selector: "#andre-rouberte > p:nth-of-type(6)", type: "html", value: "Paralelamente, desenvolve e ministra <strong>cursos, treinamentos e palestras na área de segurança</strong>, aplicando os princípios das artes marciais em contextos profissionais, com foco em disciplina, controle emocional, preparo técnico e gestão de risco." },
          { selector: ".hero-buttons2 a.btn:first-child", value: "ASSOCIAR-SE" },
          { selector: ".hero-buttons2 a.btn:last-child", value: "Voltar ao início" }
        ]
      },
      "competicoes.html": {
        title: "WECL - Competições e Eventos",
        rules: [
          { selector: ".hero h1", value: "COMPETIÇÕES E EVENTOS" },
          { selector: ".hero p", value: "Fique por dentro das competições e eventos que estão por vir!" },
          { selector: ".hero-buttons a.btn:first-child", value: "ASSOCIAR-SE" },
          { selector: ".hero-buttons a.btn:last-child", value: "Voltar ao início" }
        ]
      },
      "rankings.html": {
        title: "WECL - World Combat Rankings",
        rules: [
          { selector: ".hero h1", value: "WORLD COMBAT RANKINGS" },
          { selector: ".hero p", value: "Junte-se à elite do kickboxing. Participe de competições oficiais, registre seus resultados e suba no World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "ASSOCIAR-SE" },
          { selector: ".hero-buttons a.btn:last-child", value: "Voltar ao início" }
        ]
      },
      "login.html": {
        title: "WECL - Login",
        rules: [
          { selector: ".login-container h1", value: "LOGIN" },
          { selector: ".login-tabs .tab[data-type='cliente']", value: "Cliente" },
          { selector: ".login-tabs .tab[data-type='admin']", value: "Administrador" },
          { selector: "#loginForm label:nth-of-type(1)", value: "Email" },
          { selector: "#loginForm label:nth-of-type(2)", value: "Senha" },
          { selector: ".admin-only label", value: "Código de Segurança" },
          { selector: "#codigoAdmin", type: "placeholder", value: "Código admin" },
          { selector: "#loginErro", value: "Email ou senha inválidos." },
          { selector: "#loginForm .submit", value: "Entrar" },
          { selector: ".login-container > p", type: "html", value: "Não tem conta? <a href=\"./registrar.html\">Registre-se aqui</a>" }
        ]
      },
      "registrar.html": {
        title: "WECL - Registrar",
        rules: [
          { selector: ".container h1", value: "Cadastro WECL" },
          { selector: "#registrarForm > h2:nth-of-type(1)", value: "Informações Pessoais" },
          { selector: "#registrarForm > label:nth-of-type(1)", value: "Nome Completo" },
          { selector: "#registrarForm > label:nth-of-type(2)", value: "Email" },
          { selector: "#registrarForm > label:nth-of-type(3)", value: "Senha" },
          { selector: "#senha", type: "placeholder", value: "Mínimo 6 caracteres" },
          { selector: "#registrarForm > label:nth-of-type(4)", value: "Confirmar Senha" },
          { selector: "#confirmarSenha", type: "placeholder", value: "Repita a senha" },
          { selector: "#registrarForm > label:nth-of-type(5)", value: "Telefone (internacional)" },
          { selector: "#telefone", type: "placeholder", value: "+971..." },
          { selector: "#registrarForm > label:nth-of-type(6)", value: "Nickname / Nome de luta" },
          { selector: "#registrarForm > label:nth-of-type(7)", value: "País" },
          { selector: "#registrarForm > label:nth-of-type(8)", value: "Cidade" },
          { selector: "#registrarForm > h2:nth-of-type(2)", value: "Perfil" },
          { selector: "#registrarForm > label:nth-of-type(9)", value: "Tipo de Perfil" },
          { selector: "#perfil option[value='']", value: "Selecione" },
          { selector: "#perfil option[value='admin']", value: "Administrador" },
          { selector: "#perfil option[value='lutador']", value: "Lutador" },
          { selector: "#perfil option[value='treinador']", value: "Treinador" },
          { selector: "#perfil option[value='seguranca']", value: "Profissional de Segurança" },
          { selector: "#perfil option[value='empresa']", value: "Empresa" },
          { selector: "#perfil option[value='academia']", value: "Academia" },
          { selector: "#perfil option[value='arbitro']", value: "Árbitro" },
          { selector: "#perfil option[value='promotor']", value: "Promotor de Eventos" },
          { selector: "#perfil option[value='outros']", value: "Outro" },
          { selector: "#registrarForm > label:nth-of-type(10)", value: "Nível de Experiência" },
          { selector: "#nivel option[value='iniciante']", value: "Iniciante" },
          { selector: "#nivel option[value='intermediario']", value: "Intermediário" },
          { selector: "#nivel option[value='avancado']", value: "Avançado" },
          { selector: "#nivel option[value='profissional']", value: "Profissional" },
          { selector: ".grupo.lutador.treinador h2", value: "Modalidades" },
          { selector: ".grupo.lutador.treinador > label", value: "Lutas praticadas" },
          { selector: ".grupo.lutador:not(.treinador) h2", value: "Dados Competitivos" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(1)", value: "Experiência em competição" },
          { selector: "#expCompetitiva option[value='nao']", value: "Não" },
          { selector: "#expCompetitiva option[value='amador']", value: "Amador" },
          { selector: "#expCompetitiva option[value='profissional']", value: "Profissional" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(2)", value: "Categoria de peso" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(3)", value: "Altura (cm)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(4)", value: "Peso (kg)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(5)", value: "Cartel (ex: 10-2-1)" },
          { selector: "#cartel", type: "placeholder", value: "Vitórias-Derrotas-Empates" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(6)", value: "World Combat Rankings" },
          { selector: ".grupo.seguranca h2", value: "Área de Segurança" },
          { selector: ".grupo.seguranca > label:nth-of-type(1)", value: "Certificações" },
          { selector: ".grupo.seguranca > label:nth-of-type(2)", value: "Experiência" },
          { selector: ".grupo.empresa.academia h2", value: "Empresa / Academia" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(1)", value: "Nome da empresa/academia" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(2)", value: "Tipo" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(3)", value: "Nº de atletas" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(4)", value: "Website" },
          { selector: "#website", type: "placeholder", value: "https://..." },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros h2", value: "Informações Adicionais" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(1)", value: "Disponibilidade para eventos" },
          { selector: "#disponibilidade option[value='sim']", value: "Sim" },
          { selector: "#disponibilidade option[value='nao']", value: "Não" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(2)", value: "Interesse em cursos" },
          { selector: "#interesseCursos option[value='sim']", value: "Sim" },
          { selector: "#interesseCursos option[value='nao']", value: "Não" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(3)", value: "Instagram" },
          { selector: "#instagram", type: "placeholder", value: "@seuusuario" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(4)", value: "Objetivo" },
          { selector: "#registrarForm button[type='submit']", value: "Cadastrar" }
        ]
      }
    }
  },
  en: {
    languageLabel: "Language",
    languageNames: {
      pt: "PT",
      en: "EN",
      es: "ES",
      ar: "AR"
    },
    common: {
      navAbout: "About",
      navCompetitions: "Competitions",
      navRankings: "World Combat Rankings",
      navLogin: "Login",
      navRegister: "SIGN UP",
      headerMenu: "Menu",
      footer: "© WECL - WORLD EXTREME COMBAT LEAGUE — All Rights Reserved",
      authDashboard: "My dashboard",
      authCompetitions: "Competitions",
      authRankings: "World Combat Rankings",
      authLogout: "Log out"
    },
    pages: {
      "index.html": {
        title: "WECL - WORLD EXTREME COMBAT LEAGUE",
        rules: [
          { selector: ".hero h1", value: "WORLD EXTREME COMBAT LEAGUE" },
          { selector: ".hero p", value: "Join the kickboxing elite. Take part in official competitions, record your results, and climb the World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "JOIN NOW" },
          { selector: ".hero-buttons a.btn:last-child", value: "VIEW COMPETITIONS" },
          { selector: "#competicoes h2", value: "COMPETITIONS" },
          { selector: "#competicoes .subtitle", value: "Register for upcoming official competitions" },
          { selector: "#competicoes .card:nth-child(1) h3", value: "Brazil National Kickboxing Championship 2025" },
          { selector: "#competicoes .card:nth-child(1) p", value: "National championship featuring the top weight divisions." },
          { selector: "#competicoes .card:nth-child(2) h3", value: "Brazil Kickboxing Cup" },
          { selector: "#competicoes .card:nth-child(2) p", value: "Qualifying event for international tournaments." },
          { selector: "#competicoes .card:nth-child(3) h3", value: "International Open Tournament" },
          { selector: "#competicoes .card:nth-child(3) p", value: "Open to all divisions and experience levels." },
          { selector: "#rankings .subtitle", value: "Overall athlete ranking based on accumulated points" },
          { selector: "#rankings th:nth-child(1)", value: "POSITION" },
          { selector: "#rankings th:nth-child(2)", value: "ATHLETE" },
          { selector: "#rankings th:nth-child(3)", value: "COMPETITIONS" },
          { selector: "#rankings th:nth-child(4)", value: "POINTS" }
        ]
      },
      "sobre.html": {
        title: "WECL - About",
        rules: [
          { selector: "#wecl-sobre > h1.hero2", value: "WECL – World Extreme Combat League" },
          { selector: "#wecl-sobre > p:nth-of-type(1)", type: "html", value: "<strong>WECL – World Extreme Combat League</strong> is an international combat federation created to <strong>strengthen, organize, and expand the global martial arts landscape</strong>." },
          { selector: "#wecl-sobre > p:nth-of-type(2)", value: "With a modern and integrated vision of sport, WECL serves as a platform that connects athletes, coaches, organizations, and fans, promoting technical development, athlete recognition, and the professionalization of combat sports." },
          { selector: "#wecl-sobre > h2:nth-of-type(1)", value: "🥊 Mission" },
          { selector: "#wecl-sobre > p:nth-of-type(3)", value: "Promote martial arts globally by encouraging excellence, discipline, and respect while creating real growth opportunities for athletes and industry professionals." },
          { selector: "#wecl-sobre > h2:nth-of-type(2)", value: "🌐 Scope" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(1)", value: "Centralization of the global World Combat Rankings" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(2)", value: "Organization and sanctioning of international events" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(3)", value: "Integration across disciplines (kickboxing, muay thai, MMA, and more)" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(4)", value: "Development of courses and training in the security field" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(5)", value: "Training of qualified athletes, coaches, and professionals" },
          { selector: "#wecl-sobre > h2:nth-of-type(3)", value: "🏆 Vision" },
          { selector: "#wecl-sobre > p:nth-of-type(4)", value: "To become one of the world's leading references in martial arts organization and regulation, recognized for credibility, innovation, and impact on the sport's development." },
          { selector: "#wecl-sobre > h2:nth-of-type(4)", value: "⚖️ Values" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(1)", type: "html", value: "<strong>Excellence</strong> – high technical and organizational standards" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(2)", type: "html", value: "<strong>Integrity</strong> – transparency and ethics" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(3)", type: "html", value: "<strong>Respect</strong> – appreciation for athletes and disciplines" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(4)", type: "html", value: "<strong>Innovation</strong> – continuous evolution of the sport" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(5)", type: "html", value: "<strong>Discipline</strong> – the foundation of martial arts" },
          { selector: "#wecl-sobre > h2:nth-of-type(5)", value: "🚀 Purpose" },
          { selector: "#wecl-sobre > p:nth-of-type(5)", type: "html", value: "More than a federation, WECL is a global movement created to <strong>unify, value, and propel martial arts</strong>, building a strong ecosystem where competition, education, and development move together." },
          { selector: "#andre-rouberte > h1.hero2", value: "FOUNDER" },
          { selector: ".idealizador-content h3", value: "Professional Athlete | Kickboxing World Champion | International Coach" },
          { selector: ".idealizador-content p:nth-of-type(1)", type: "html", value: "André Roberto Rouberte is one of the standout names in international martial arts, with a solid career built over more than two decades dedicated to <strong>kickboxing</strong>, <strong>muay thai</strong>, and <strong>MMA</strong>." },
          { selector: ".idealizador-content p:nth-of-type(2)", type: "html", value: "Recognized for his technical excellence and competitive versatility, he has won major titles in several prestigious organizations, especially <strong>WAKO (World Association of Kickboxing Organizations)</strong>. His journey includes competitions and victories across Europe, South America, and Asia." },
          { selector: "#andre-rouberte > h2:nth-of-type(1)", value: "🏆 Career and Achievements" },
          { selector: "#andre-rouberte > h2:nth-of-type(2)", value: "🎖️ International Recognition" },
          { selector: "#andre-rouberte > p:nth-of-type(1)", type: "html", value: "For his outstanding career and contribution to martial arts development, André Rouberte was honored with the <strong>The Legends of Sport Medal</strong>, awarded by the international martial arts union." },
          { selector: "#andre-rouberte > h2:nth-of-type(3)", value: "🥊 Style and Philosophy" },
          { selector: "#andre-rouberte > p:nth-of-type(2)", value: "With a technical, strategic, and highly efficient style, André stood out for his ability to compete at a high level across multiple disciplines. His approach combines discipline, physical preparation, and tactical intelligence." },
          { selector: "#andre-rouberte > h2:nth-of-type(4)", value: "🌍 Current Work" },
          { selector: "#andre-rouberte > p:nth-of-type(3)", value: "After consolidating his career as an athlete, André Roberto Rouberte expanded his work beyond competition and became a reference in the global development of martial arts." },
          { selector: "#andre-rouberte > p:nth-of-type(4)", type: "html", value: "He currently works as an <strong>international coach</strong> and <strong>mentor</strong>, sharing his experience with athletes and professionals while helping develop new talent." },
          { selector: "#andre-rouberte > p:nth-of-type(5)", type: "html", value: "He is also the creator of <strong>WECL</strong>, with the goal of strengthening, professionalizing, and expanding the global sports landscape." },
          { selector: "#andre-rouberte > p:nth-of-type(6)", type: "html", value: "At the same time, he develops and leads <strong>courses, training programs, and lectures in the security field</strong>, applying martial arts principles in professional contexts with a focus on discipline, emotional control, technical preparation, and risk management." },
          { selector: ".hero-buttons2 a.btn:first-child", value: "JOIN NOW" },
          { selector: ".hero-buttons2 a.btn:last-child", value: "Back to home" }
        ]
      },
      "competicoes.html": {
        title: "WECL - Competitions and Events",
        rules: [
          { selector: ".hero h1", value: "COMPETITIONS AND EVENTS" },
          { selector: ".hero p", value: "Stay up to date with upcoming competitions and events!" },
          { selector: ".hero-buttons a.btn:first-child", value: "JOIN NOW" },
          { selector: ".hero-buttons a.btn:last-child", value: "Back to home" }
        ]
      },
      "rankings.html": {
        title: "WECL - World Combat Rankings",
        rules: [
          { selector: ".hero h1", value: "WORLD COMBAT RANKINGS" },
          { selector: ".hero p", value: "Join the kickboxing elite. Take part in official competitions, record your results, and climb the World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "JOIN NOW" },
          { selector: ".hero-buttons a.btn:last-child", value: "Back to home" }
        ]
      },
      "login.html": {
        title: "WECL - Login",
        rules: [
          { selector: ".login-container h1", value: "LOGIN" },
          { selector: ".login-tabs .tab[data-type='cliente']", value: "Client" },
          { selector: ".login-tabs .tab[data-type='admin']", value: "Administrator" },
          { selector: "#loginForm label:nth-of-type(1)", value: "Email" },
          { selector: "#loginForm label:nth-of-type(2)", value: "Password" },
          { selector: ".admin-only label", value: "Security Code" },
          { selector: "#codigoAdmin", type: "placeholder", value: "Admin code" },
          { selector: "#loginErro", value: "Invalid email or password." },
          { selector: "#loginForm .submit", value: "Sign in" },
          { selector: ".login-container > p", type: "html", value: "Don't have an account? <a href=\"./registrar.html\">Register here</a>" }
        ]
      },
      "registrar.html": {
        title: "WECL - Register",
        rules: [
          { selector: ".container h1", value: "WECL Registration" },
          { selector: "#registrarForm > h2:nth-of-type(1)", value: "Personal Information" },
          { selector: "#registrarForm > label:nth-of-type(1)", value: "Full Name" },
          { selector: "#registrarForm > label:nth-of-type(2)", value: "Email" },
          { selector: "#registrarForm > label:nth-of-type(3)", value: "Password" },
          { selector: "#senha", type: "placeholder", value: "Minimum 6 characters" },
          { selector: "#registrarForm > label:nth-of-type(4)", value: "Confirm Password" },
          { selector: "#confirmarSenha", type: "placeholder", value: "Repeat password" },
          { selector: "#registrarForm > label:nth-of-type(5)", value: "Phone (international)" },
          { selector: "#telefone", type: "placeholder", value: "+971..." },
          { selector: "#registrarForm > label:nth-of-type(6)", value: "Nickname / Fight name" },
          { selector: "#registrarForm > label:nth-of-type(7)", value: "Country" },
          { selector: "#registrarForm > label:nth-of-type(8)", value: "City" },
          { selector: "#registrarForm > h2:nth-of-type(2)", value: "Profile" },
          { selector: "#registrarForm > label:nth-of-type(9)", value: "Profile Type" },
          { selector: "#perfil option[value='']", value: "Select" },
          { selector: "#perfil option[value='admin']", value: "Administrator" },
          { selector: "#perfil option[value='lutador']", value: "Fighter" },
          { selector: "#perfil option[value='treinador']", value: "Coach" },
          { selector: "#perfil option[value='seguranca']", value: "Security Professional" },
          { selector: "#perfil option[value='empresa']", value: "Company" },
          { selector: "#perfil option[value='academia']", value: "Academy" },
          { selector: "#perfil option[value='arbitro']", value: "Referee" },
          { selector: "#perfil option[value='promotor']", value: "Event Promoter" },
          { selector: "#perfil option[value='outros']", value: "Other" },
          { selector: "#registrarForm > label:nth-of-type(10)", value: "Experience Level" },
          { selector: "#nivel option[value='iniciante']", value: "Beginner" },
          { selector: "#nivel option[value='intermediario']", value: "Intermediate" },
          { selector: "#nivel option[value='avancado']", value: "Advanced" },
          { selector: "#nivel option[value='profissional']", value: "Professional" },
          { selector: ".grupo.lutador.treinador h2", value: "Disciplines" },
          { selector: ".grupo.lutador.treinador > label", value: "Practiced combat styles" },
          { selector: ".grupo.lutador:not(.treinador) h2", value: "Competitive Data" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(1)", value: "Competition experience" },
          { selector: "#expCompetitiva option[value='nao']", value: "No" },
          { selector: "#expCompetitiva option[value='amador']", value: "Amateur" },
          { selector: "#expCompetitiva option[value='profissional']", value: "Professional" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(2)", value: "Weight class" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(3)", value: "Height (cm)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(4)", value: "Weight (kg)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(5)", value: "Record (e.g. 10-2-1)" },
          { selector: "#cartel", type: "placeholder", value: "Wins-Losses-Draws" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(6)", value: "World Combat Rankings" },
          { selector: ".grupo.seguranca h2", value: "Security Area" },
          { selector: ".grupo.seguranca > label:nth-of-type(1)", value: "Certifications" },
          { selector: ".grupo.seguranca > label:nth-of-type(2)", value: "Experience" },
          { selector: ".grupo.empresa.academia h2", value: "Company / Academy" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(1)", value: "Company/academy name" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(2)", value: "Type" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(3)", value: "Number of athletes" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(4)", value: "Website" },
          { selector: "#website", type: "placeholder", value: "https://..." },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros h2", value: "Additional Information" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(1)", value: "Available for events" },
          { selector: "#disponibilidade option[value='sim']", value: "Yes" },
          { selector: "#disponibilidade option[value='nao']", value: "No" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(2)", value: "Interested in courses" },
          { selector: "#interesseCursos option[value='sim']", value: "Yes" },
          { selector: "#interesseCursos option[value='nao']", value: "No" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(3)", value: "Instagram" },
          { selector: "#instagram", type: "placeholder", value: "@yourhandle" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(4)", value: "Goal" },
          { selector: "#registrarForm button[type='submit']", value: "Register" }
        ]
      }
    }
  },
  es: {
    languageLabel: "Idioma",
    languageNames: {
      pt: "PT",
      en: "EN",
      es: "ES",
      ar: "AR"
    },
    common: {
      navAbout: "Sobre",
      navCompetitions: "Competiciones",
      navRankings: "World Combat Rankings",
      navLogin: "Acceso",
      navRegister: "REGISTRARSE",
      headerMenu: "Menú",
      footer: "© WECL - WORLD EXTREME COMBAT LEAGUE — Todos los derechos reservados",
      authDashboard: "Mi panel",
      authCompetitions: "Competiciones",
      authRankings: "World Combat Rankings",
      authLogout: "Salir"
    },
    pages: {
      "index.html": {
        title: "WECL - WORLD EXTREME COMBAT LEAGUE",
        rules: [
          { selector: ".hero h1", value: "WORLD EXTREME COMBAT LEAGUE" },
          { selector: ".hero p", value: "Únete a la élite del kickboxing. Participa en competiciones oficiales, registra tus resultados y sube en el World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "ASOCIARME" },
          { selector: ".hero-buttons a.btn:last-child", value: "VER COMPETICIONES" },
          { selector: "#competicoes h2", value: "COMPETICIONES" },
          { selector: "#competicoes .subtitle", value: "Inscríbete en las próximas competiciones oficiales" },
          { selector: "#competicoes .card:nth-child(1) h3", value: "Campeonato Nacional de Kickboxing 2025" },
          { selector: "#competicoes .card:nth-child(1) p", value: "Campeonato nacional con las mejores categorías de peso." },
          { selector: "#competicoes .card:nth-child(2) h3", value: "Copa Brasil de Kickboxing" },
          { selector: "#competicoes .card:nth-child(2) p", value: "Competición clasificatoria para eventos internacionales." },
          { selector: "#competicoes .card:nth-child(3) h3", value: "Torneo Internacional Open" },
          { selector: "#competicoes .card:nth-child(3) p", value: "Abierto a todas las categorías y niveles." },
          { selector: "#rankings .subtitle", value: "Clasificación general de atletas por puntos acumulados" },
          { selector: "#rankings th:nth-child(1)", value: "POSICIÓN" },
          { selector: "#rankings th:nth-child(2)", value: "ATLETA" },
          { selector: "#rankings th:nth-child(3)", value: "COMPETICIONES" },
          { selector: "#rankings th:nth-child(4)", value: "PUNTOS" }
        ]
      },
      "sobre.html": {
        title: "WECL - Sobre",
        rules: [
          { selector: "#wecl-sobre > h1.hero2", value: "WECL – World Extreme Combat League" },
          { selector: "#wecl-sobre > p:nth-of-type(1)", type: "html", value: "La <strong>WECL – World Extreme Combat League</strong> es una federación internacional de combate creada con el propósito de <strong>fortalecer, organizar y expandir el escenario global de las artes marciales</strong>." },
          { selector: "#wecl-sobre > p:nth-of-type(2)", value: "Con una visión moderna e integrada del deporte, la WECL surge como una plataforma que conecta atletas, entrenadores, organizaciones y aficionados, promoviendo el desarrollo técnico, la valorización de los competidores y la profesionalización de las modalidades de combate." },
          { selector: "#wecl-sobre > h2:nth-of-type(1)", value: "🥊 Misión" },
          { selector: "#wecl-sobre > p:nth-of-type(3)", value: "Promover las artes marciales a nivel global, incentivando la excelencia, la disciplina y el respeto, al mismo tiempo que crea oportunidades reales de crecimiento para atletas y profesionales del sector." },
          { selector: "#wecl-sobre > h2:nth-of-type(2)", value: "🌐 Actuación" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(1)", value: "Centralización del World Combat Rankings global" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(2)", value: "Realización y aval de eventos internacionales" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(3)", value: "Integración entre modalidades (kickboxing, muay thai, MMA y otras)" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(4)", value: "Desarrollo de cursos y entrenamientos en el área de seguridad" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(5)", value: "Formación de atletas, entrenadores y profesionales cualificados" },
          { selector: "#wecl-sobre > h2:nth-of-type(3)", value: "🏆 Visión" },
          { selector: "#wecl-sobre > p:nth-of-type(4)", value: "Convertirse en una de las principales referencias mundiales en la organización y reglamentación de las artes marciales, reconocida por su credibilidad, innovación e impacto en el desarrollo del deporte." },
          { selector: "#wecl-sobre > h2:nth-of-type(4)", value: "⚖️ Valores" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(1)", type: "html", value: "<strong>Excelencia</strong> – alto nivel técnico y organizacional" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(2)", type: "html", value: "<strong>Integridad</strong> – transparencia y ética" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(3)", type: "html", value: "<strong>Respeto</strong> – valorización de atletas y modalidades" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(4)", type: "html", value: "<strong>Innovación</strong> – evolución constante del deporte" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(5)", type: "html", value: "<strong>Disciplina</strong> – base de las artes marciales" },
          { selector: "#wecl-sobre > h2:nth-of-type(5)", value: "🚀 Propósito" },
          { selector: "#wecl-sobre > p:nth-of-type(5)", type: "html", value: "Más que una federación, la WECL nace como un movimiento global para <strong>unificar, valorar e impulsar las artes marciales</strong>, creando un ecosistema sólido donde competencia, educación y desarrollo caminan juntos." },
          { selector: "#andre-rouberte > h1.hero2", value: "IDEALIZADOR" },
          { selector: ".idealizador-content h3", value: "Atleta Profesional | Campeón Mundial de Kickboxing | Entrenador Internacional" },
          { selector: ".idealizador-content p:nth-of-type(1)", type: "html", value: "André Roberto Rouberte es uno de los nombres destacados de las artes marciales en el escenario internacional, con una carrera sólida construida a lo largo de más de dos décadas de dedicación al <strong>kickboxing</strong>, <strong>muay thai</strong> y <strong>MMA</strong>." },
          { selector: ".idealizador-content p:nth-of-type(2)", type: "html", value: "Reconocido por su excelencia técnica y versatilidad competitiva, conquistó títulos importantes en varias organizaciones de prestigio mundial, con énfasis en la <strong>WAKO (World Association of Kickboxing Organizations)</strong>. Su trayectoria incluye competiciones y victorias en Europa, América del Sur y Asia." },
          { selector: "#andre-rouberte > h2:nth-of-type(1)", value: "🏆 Carrera y Logros" },
          { selector: "#andre-rouberte > h2:nth-of-type(2)", value: "🎖️ Reconocimiento Internacional" },
          { selector: "#andre-rouberte > p:nth-of-type(1)", type: "html", value: "Por su trayectoria de excelencia y contribución al desarrollo de las artes marciales, André Rouberte fue homenajeado con la <strong>The Legends of Sport Medal</strong>, otorgada por la unión internacional de artes marciales." },
          { selector: "#andre-rouberte > h2:nth-of-type(3)", value: "🥊 Estilo y Filosofía" },
          { selector: "#andre-rouberte > p:nth-of-type(2)", value: "Con un estilo técnico, estratégico y altamente eficiente, André se destacó por su capacidad de competir al más alto nivel en múltiples modalidades. Su enfoque combina disciplina, preparación física e inteligencia táctica." },
          { selector: "#andre-rouberte > h2:nth-of-type(4)", value: "🌍 Actuación Actual" },
          { selector: "#andre-rouberte > p:nth-of-type(3)", value: "Después de consolidar su carrera como atleta, André Roberto Rouberte amplió su actuación más allá de la competición y se convirtió en una referencia en el desarrollo global de las artes marciales." },
          { selector: "#andre-rouberte > p:nth-of-type(4)", type: "html", value: "Actualmente actúa como <strong>entrenador internacional</strong> y <strong>mentor</strong>, compartiendo su experiencia con atletas y profesionales del área y contribuyendo a la formación de nuevos talentos." },
          { selector: "#andre-rouberte > p:nth-of-type(5)", type: "html", value: "También es el idealizador de la <strong>WECL</strong>, con el objetivo de fortalecer, profesionalizar y expandir el escenario deportivo mundial." },
          { selector: "#andre-rouberte > p:nth-of-type(6)", type: "html", value: "Paralelamente, desarrolla e imparte <strong>cursos, entrenamientos y conferencias en el área de seguridad</strong>, aplicando los principios de las artes marciales en contextos profesionales, con foco en disciplina, control emocional, preparación técnica y gestión de riesgos." },
          { selector: ".hero-buttons2 a.btn:first-child", value: "ASOCIARME" },
          { selector: ".hero-buttons2 a.btn:last-child", value: "Volver al inicio" }
        ]
      },
      "competicoes.html": {
        title: "WECL - Competiciones y Eventos",
        rules: [
          { selector: ".hero h1", value: "COMPETICIONES Y EVENTOS" },
          { selector: ".hero p", value: "¡Mantente al tanto de las competiciones y eventos que se acercan!" },
          { selector: ".hero-buttons a.btn:first-child", value: "ASOCIARME" },
          { selector: ".hero-buttons a.btn:last-child", value: "Volver al inicio" }
        ]
      },
      "rankings.html": {
        title: "WECL - World Combat Rankings",
        rules: [
          { selector: ".hero h1", value: "WORLD COMBAT RANKINGS" },
          { selector: ".hero p", value: "Únete a la élite del kickboxing. Participa en competiciones oficiales, registra tus resultados y sube en el World Combat Rankings." },
          { selector: ".hero-buttons a.btn:first-child", value: "ASOCIARME" },
          { selector: ".hero-buttons a.btn:last-child", value: "Volver al inicio" }
        ]
      },
      "login.html": {
        title: "WECL - Acceso",
        rules: [
          { selector: ".login-container h1", value: "ACCESO" },
          { selector: ".login-tabs .tab[data-type='cliente']", value: "Cliente" },
          { selector: ".login-tabs .tab[data-type='admin']", value: "Administrador" },
          { selector: "#loginForm label:nth-of-type(1)", value: "Email" },
          { selector: "#loginForm label:nth-of-type(2)", value: "Contraseña" },
          { selector: ".admin-only label", value: "Código de Seguridad" },
          { selector: "#codigoAdmin", type: "placeholder", value: "Código admin" },
          { selector: "#loginErro", value: "Email o contraseña inválidos." },
          { selector: "#loginForm .submit", value: "Entrar" },
          { selector: ".login-container > p", type: "html", value: "¿No tienes cuenta? <a href=\"./registrar.html\">Regístrate aquí</a>" }
        ]
      },
      "registrar.html": {
        title: "WECL - Registro",
        rules: [
          { selector: ".container h1", value: "Registro WECL" },
          { selector: "#registrarForm > h2:nth-of-type(1)", value: "Información Personal" },
          { selector: "#registrarForm > label:nth-of-type(1)", value: "Nombre Completo" },
          { selector: "#registrarForm > label:nth-of-type(2)", value: "Email" },
          { selector: "#registrarForm > label:nth-of-type(3)", value: "Contraseña" },
          { selector: "#senha", type: "placeholder", value: "Mínimo 6 caracteres" },
          { selector: "#registrarForm > label:nth-of-type(4)", value: "Confirmar Contraseña" },
          { selector: "#confirmarSenha", type: "placeholder", value: "Repite la contraseña" },
          { selector: "#registrarForm > label:nth-of-type(5)", value: "Teléfono (internacional)" },
          { selector: "#telefone", type: "placeholder", value: "+971..." },
          { selector: "#registrarForm > label:nth-of-type(6)", value: "Apodo / Nombre de pelea" },
          { selector: "#registrarForm > label:nth-of-type(7)", value: "País" },
          { selector: "#registrarForm > label:nth-of-type(8)", value: "Ciudad" },
          { selector: "#registrarForm > h2:nth-of-type(2)", value: "Perfil" },
          { selector: "#registrarForm > label:nth-of-type(9)", value: "Tipo de Perfil" },
          { selector: "#perfil option[value='']", value: "Selecciona" },
          { selector: "#perfil option[value='admin']", value: "Administrador" },
          { selector: "#perfil option[value='lutador']", value: "Luchador" },
          { selector: "#perfil option[value='treinador']", value: "Entrenador" },
          { selector: "#perfil option[value='seguranca']", value: "Profesional de Seguridad" },
          { selector: "#perfil option[value='empresa']", value: "Empresa" },
          { selector: "#perfil option[value='academia']", value: "Academia" },
          { selector: "#perfil option[value='arbitro']", value: "Árbitro" },
          { selector: "#perfil option[value='promotor']", value: "Promotor de Eventos" },
          { selector: "#perfil option[value='outros']", value: "Otro" },
          { selector: "#registrarForm > label:nth-of-type(10)", value: "Nivel de Experiencia" },
          { selector: "#nivel option[value='iniciante']", value: "Principiante" },
          { selector: "#nivel option[value='intermediario']", value: "Intermedio" },
          { selector: "#nivel option[value='avancado']", value: "Avanzado" },
          { selector: "#nivel option[value='profissional']", value: "Profesional" },
          { selector: ".grupo.lutador.treinador h2", value: "Modalidades" },
          { selector: ".grupo.lutador.treinador > label", value: "Combates practicados" },
          { selector: ".grupo.lutador:not(.treinador) h2", value: "Datos Competitivos" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(1)", value: "Experiencia en competición" },
          { selector: "#expCompetitiva option[value='nao']", value: "No" },
          { selector: "#expCompetitiva option[value='amador']", value: "Amateur" },
          { selector: "#expCompetitiva option[value='profissional']", value: "Profesional" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(2)", value: "Categoría de peso" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(3)", value: "Altura (cm)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(4)", value: "Peso (kg)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(5)", value: "Récord (ej: 10-2-1)" },
          { selector: "#cartel", type: "placeholder", value: "Victorias-Derrotas-Empates" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(6)", value: "World Combat Rankings" },
          { selector: ".grupo.seguranca h2", value: "Área de Seguridad" },
          { selector: ".grupo.seguranca > label:nth-of-type(1)", value: "Certificaciones" },
          { selector: ".grupo.seguranca > label:nth-of-type(2)", value: "Experiencia" },
          { selector: ".grupo.empresa.academia h2", value: "Empresa / Academia" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(1)", value: "Nombre de la empresa/academia" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(2)", value: "Tipo" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(3)", value: "Nº de atletas" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(4)", value: "Sitio web" },
          { selector: "#website", type: "placeholder", value: "https://..." },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros h2", value: "Información Adicional" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(1)", value: "Disponibilidad para eventos" },
          { selector: "#disponibilidade option[value='sim']", value: "Sí" },
          { selector: "#disponibilidade option[value='nao']", value: "No" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(2)", value: "Interés en cursos" },
          { selector: "#interesseCursos option[value='sim']", value: "Sí" },
          { selector: "#interesseCursos option[value='nao']", value: "No" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(3)", value: "Instagram" },
          { selector: "#instagram", type: "placeholder", value: "@tuusuario" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(4)", value: "Objetivo" },
          { selector: "#registrarForm button[type='submit']", value: "Registrar" }
        ]
      }
    }
  },
  ar: {
    languageLabel: "اللغة",
    languageNames: {
      pt: "PT",
      en: "EN",
      es: "ES",
      ar: "AR"
    },
    common: {
      navAbout: "حول",
      navCompetitions: "البطولات",
      navRankings: "تصنيف وورلد كومبات",
      navLogin: "تسجيل الدخول",
      navRegister: "سجل الآن",
      headerMenu: "القائمة",
      footer: "© WECL - WORLD EXTREME COMBAT LEAGUE — جميع الحقوق محفوظة",
      authDashboard: "لوحة التحكم",
      authCompetitions: "البطولات",
      authRankings: "تصنيف وورلد كومبات",
      authLogout: "تسجيل الخروج"
    },
    pages: {
      "index.html": {
        title: "WECL - WORLD EXTREME COMBAT LEAGUE",
        rules: [
          { selector: ".hero h1", value: "WORLD EXTREME COMBAT LEAGUE" },
          { selector: ".hero p", value: "انضم إلى نخبة الكيك بوكسينغ. شارك في البطولات الرسمية، وسجّل نتائجك، وارتقِ في تصنيف وورلد كومبات." },
          { selector: ".hero-buttons a.btn:first-child", value: "انضم الآن" },
          { selector: ".hero-buttons a.btn:last-child", value: "عرض البطولات" },
          { selector: "#competicoes h2", value: "البطولات" },
          { selector: "#competicoes .subtitle", value: "سجّل في البطولات الرسمية القادمة" },
          { selector: "#competicoes .card:nth-child(1) h3", value: "بطولة البرازيل الوطنية للكيك بوكسينغ 2025" },
          { selector: "#competicoes .card:nth-child(1) p", value: "بطولة وطنية تضم أفضل فئات الأوزان." },
          { selector: "#competicoes .card:nth-child(2) h3", value: "كأس البرازيل للكيك بوكسينغ" },
          { selector: "#competicoes .card:nth-child(2) p", value: "بطولة تأهيلية للأحداث الدولية." },
          { selector: "#competicoes .card:nth-child(3) h3", value: "البطولة الدولية المفتوحة" },
          { selector: "#competicoes .card:nth-child(3) p", value: "مفتوحة لجميع الفئات والمستويات." },
          { selector: "#rankings .subtitle", value: "الترتيب العام للرياضيين وفق النقاط المتراكمة" },
          { selector: "#rankings th:nth-child(1)", value: "الترتيب" },
          { selector: "#rankings th:nth-child(2)", value: "الرياضي" },
          { selector: "#rankings th:nth-child(3)", value: "البطولات" },
          { selector: "#rankings th:nth-child(4)", value: "النقاط" }
        ]
      },
      "sobre.html": {
        title: "WECL - حول",
        rules: [
          { selector: "#wecl-sobre > h1.hero2", value: "WECL – World Extreme Combat League" },
          { selector: "#wecl-sobre > p:nth-of-type(1)", type: "html", value: "تُعد <strong>WECL – World Extreme Combat League</strong> اتحادًا دوليًا لرياضات القتال أُنشئ بهدف <strong>تعزيز وتنظيم وتوسيع المشهد العالمي للفنون القتالية</strong>." },
          { selector: "#wecl-sobre > p:nth-of-type(2)", value: "برؤية حديثة ومتكاملة للرياضة، تمثل WECL منصة تربط الرياضيين والمدربين والمنظمات والجماهير، وتدعم التطور الفني وتقدير المنافسين واحتراف مختلف رياضات القتال." },
          { selector: "#wecl-sobre > h2:nth-of-type(1)", value: "🥊 الرسالة" },
          { selector: "#wecl-sobre > p:nth-of-type(3)", value: "نشر الفنون القتالية عالميًا من خلال تشجيع التميز والانضباط والاحترام، مع خلق فرص حقيقية للنمو للرياضيين والمحترفين في هذا القطاع." },
          { selector: "#wecl-sobre > h2:nth-of-type(2)", value: "🌐 نطاق العمل" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(1)", value: "توحيد وإدارة تصنيف وورلد كومبات عالميًا" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(2)", value: "تنظيم واعتماد الفعاليات الدولية" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(3)", value: "دمج مختلف الرياضات مثل الكيك بوكسينغ والمواي تاي وMMA وغيرها" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(4)", value: "تطوير الدورات والبرامج التدريبية في مجال الأمن" },
          { selector: "#wecl-sobre > ul:nth-of-type(1) li:nth-child(5)", value: "إعداد رياضيين ومدربين ومحترفين مؤهلين" },
          { selector: "#wecl-sobre > h2:nth-of-type(3)", value: "🏆 الرؤية" },
          { selector: "#wecl-sobre > p:nth-of-type(4)", value: "أن تصبح واحدة من أهم المرجعيات العالمية في تنظيم وتقنين الفنون القتالية، مع الاعتراف بها بفضل المصداقية والابتكار والأثر في تطوير الرياضة." },
          { selector: "#wecl-sobre > h2:nth-of-type(4)", value: "⚖️ القيم" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(1)", type: "html", value: "<strong>التميز</strong> – مستوى فني وتنظيمي عالٍ" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(2)", type: "html", value: "<strong>النزاهة</strong> – الشفافية والأخلاق" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(3)", type: "html", value: "<strong>الاحترام</strong> – تقدير الرياضيين والرياضات" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(4)", type: "html", value: "<strong>الابتكار</strong> – التطور المستمر للرياضة" },
          { selector: "#wecl-sobre > ul:nth-of-type(2) li:nth-child(5)", type: "html", value: "<strong>الانضباط</strong> – أساس الفنون القتالية" },
          { selector: "#wecl-sobre > h2:nth-of-type(5)", value: "🚀 الهدف" },
          { selector: "#wecl-sobre > p:nth-of-type(5)", type: "html", value: "WECL ليست مجرد اتحاد، بل حركة عالمية تهدف إلى <strong>توحيد الفنون القتالية وتعزيز قيمتها ودفعها إلى الأمام</strong>، عبر بناء منظومة قوية تتكامل فيها المنافسة والتعليم والتطوير." },
          { selector: "#andre-rouberte > h1.hero2", value: "المؤسس" },
          { selector: ".idealizador-content h3", value: "رياضي محترف | بطل عالم في الكيك بوكسينغ | مدرب دولي" },
          { selector: ".idealizador-content p:nth-of-type(1)", type: "html", value: "يُعد أندريه روبرتو روبيرتي من الأسماء البارزة في الفنون القتالية على الساحة الدولية، ويمتلك مسيرة قوية بُنيت على أكثر من عقدين من التفاني في <strong>الكيك بوكسينغ</strong> و<strong>المواي تاي</strong> و<strong>MMA</strong>." },
          { selector: ".idealizador-content p:nth-of-type(2)", type: "html", value: "اشتهر بتميزه الفني وتنوعه التنافسي، وحقق ألقابًا مهمة في عدة منظمات عالمية مرموقة، خاصة <strong>WAKO (World Association of Kickboxing Organizations)</strong>. وتشمل مسيرته بطولات وانتصارات في أوروبا وأمريكا الجنوبية وآسيا." },
          { selector: "#andre-rouberte > h2:nth-of-type(1)", value: "🏆 المسيرة والإنجازات" },
          { selector: "#andre-rouberte > h2:nth-of-type(2)", value: "🎖️ التقدير الدولي" },
          { selector: "#andre-rouberte > p:nth-of-type(1)", type: "html", value: "تقديرًا لمسيرته المتميزة وإسهامه في تطوير الفنون القتالية، مُنح أندريه روبيرتي <strong>The Legends of Sport Medal</strong> من الاتحاد الدولي للفنون القتالية." },
          { selector: "#andre-rouberte > h2:nth-of-type(3)", value: "🥊 الأسلوب والفلسفة" },
          { selector: "#andre-rouberte > p:nth-of-type(2)", value: "بأسلوب تقني واستراتيجي عالي الكفاءة، تميز أندريه بقدرته على المنافسة على أعلى مستوى في عدة رياضات. ويجمع نهجه بين الانضباط والإعداد البدني والذكاء التكتيكي." },
          { selector: "#andre-rouberte > h2:nth-of-type(4)", value: "🌍 دوره الحالي" },
          { selector: "#andre-rouberte > p:nth-of-type(3)", value: "بعد ترسيخ مسيرته كرياضي، وسّع أندريه روبرتو روبيرتي نشاطه إلى ما بعد المنافسة، وأصبح مرجعًا في تطوير الفنون القتالية على المستوى العالمي." },
          { selector: "#andre-rouberte > p:nth-of-type(4)", type: "html", value: "يعمل حاليًا كـ<strong>مدرب دولي</strong> و<strong>مرشد</strong>، وينقل خبرته إلى الرياضيين والمتخصصين، مساهمًا في تطوير المواهب الجديدة." },
          { selector: "#andre-rouberte > p:nth-of-type(5)", type: "html", value: "وهو أيضًا مؤسس <strong>WECL</strong> بهدف تعزيز المشهد الرياضي العالمي واحترافه وتوسيعه." },
          { selector: "#andre-rouberte > p:nth-of-type(6)", type: "html", value: "وبالتوازي مع ذلك، يطوّر ويقدّم <strong>دورات وبرامج تدريبية ومحاضرات في مجال الأمن</strong>، مطبقًا مبادئ الفنون القتالية في السياقات المهنية مع التركيز على الانضباط والتحكم العاطفي والاستعداد الفني وإدارة المخاطر." },
          { selector: ".hero-buttons2 a.btn:first-child", value: "انضم الآن" },
          { selector: ".hero-buttons2 a.btn:last-child", value: "العودة إلى الرئيسية" }
        ]
      },
      "competicoes.html": {
        title: "WECL - البطولات والفعاليات",
        rules: [
          { selector: ".hero h1", value: "البطولات والفعاليات" },
          { selector: ".hero p", value: "ابقَ على اطلاع بأحدث البطولات والفعاليات القادمة." },
          { selector: ".hero-buttons a.btn:first-child", value: "انضم الآن" },
          { selector: ".hero-buttons a.btn:last-child", value: "العودة إلى الرئيسية" }
        ]
      },
      "rankings.html": {
        title: "WECL - تصنيف وورلد كومبات",
        rules: [
          { selector: ".hero h1", value: "تصنيف وورلد كومبات" },
          { selector: ".hero p", value: "انضم إلى نخبة الكيك بوكسينغ. شارك في البطولات الرسمية، وسجّل نتائجك، وارتقِ في تصنيف وورلد كومبات." },
          { selector: ".hero-buttons a.btn:first-child", value: "انضم الآن" },
          { selector: ".hero-buttons a.btn:last-child", value: "العودة إلى الرئيسية" }
        ]
      },
      "login.html": {
        title: "WECL - تسجيل الدخول",
        rules: [
          { selector: ".login-container h1", value: "تسجيل الدخول" },
          { selector: ".login-tabs .tab[data-type='cliente']", value: "عميل" },
          { selector: ".login-tabs .tab[data-type='admin']", value: "مدير" },
          { selector: "#loginForm label:nth-of-type(1)", value: "البريد الإلكتروني" },
          { selector: "#loginForm label:nth-of-type(2)", value: "كلمة المرور" },
          { selector: ".admin-only label", value: "رمز الأمان" },
          { selector: "#codigoAdmin", type: "placeholder", value: "رمز المدير" },
          { selector: "#loginErro", value: "البريد الإلكتروني أو كلمة المرور غير صحيحة." },
          { selector: "#loginForm .submit", value: "دخول" },
          { selector: ".login-container > p", type: "html", value: "ليس لديك حساب؟ <a href=\"./registrar.html\">سجل من هنا</a>" }
        ]
      },
      "registrar.html": {
        title: "WECL - التسجيل",
        rules: [
          { selector: ".container h1", value: "تسجيل WECL" },
          { selector: "#registrarForm > h2:nth-of-type(1)", value: "المعلومات الشخصية" },
          { selector: "#registrarForm > label:nth-of-type(1)", value: "الاسم الكامل" },
          { selector: "#registrarForm > label:nth-of-type(2)", value: "البريد الإلكتروني" },
          { selector: "#registrarForm > label:nth-of-type(3)", value: "كلمة المرور" },
          { selector: "#senha", type: "placeholder", value: "6 أحرف على الأقل" },
          { selector: "#registrarForm > label:nth-of-type(4)", value: "تأكيد كلمة المرور" },
          { selector: "#confirmarSenha", type: "placeholder", value: "أعد إدخال كلمة المرور" },
          { selector: "#registrarForm > label:nth-of-type(5)", value: "الهاتف (دولي)" },
          { selector: "#telefone", type: "placeholder", value: "+971..." },
          { selector: "#registrarForm > label:nth-of-type(6)", value: "الاسم الرياضي / اسم القتال" },
          { selector: "#registrarForm > label:nth-of-type(7)", value: "الدولة" },
          { selector: "#registrarForm > label:nth-of-type(8)", value: "المدينة" },
          { selector: "#registrarForm > h2:nth-of-type(2)", value: "الملف الشخصي" },
          { selector: "#registrarForm > label:nth-of-type(9)", value: "نوع الملف" },
          { selector: "#perfil option[value='']", value: "اختر" },
          { selector: "#perfil option[value='admin']", value: "مدير" },
          { selector: "#perfil option[value='lutador']", value: "مقاتل" },
          { selector: "#perfil option[value='treinador']", value: "مدرب" },
          { selector: "#perfil option[value='seguranca']", value: "متخصص أمن" },
          { selector: "#perfil option[value='empresa']", value: "شركة" },
          { selector: "#perfil option[value='academia']", value: "أكاديمية" },
          { selector: "#perfil option[value='arbitro']", value: "حكم" },
          { selector: "#perfil option[value='promotor']", value: "منظم فعاليات" },
          { selector: "#perfil option[value='outros']", value: "أخرى" },
          { selector: "#registrarForm > label:nth-of-type(10)", value: "مستوى الخبرة" },
          { selector: "#nivel option[value='iniciante']", value: "مبتدئ" },
          { selector: "#nivel option[value='intermediario']", value: "متوسط" },
          { selector: "#nivel option[value='avancado']", value: "متقدم" },
          { selector: "#nivel option[value='profissional']", value: "محترف" },
          { selector: ".grupo.lutador.treinador h2", value: "الرياضات" },
          { selector: ".grupo.lutador.treinador > label", value: "الرياضات القتالية التي تمارسها" },
          { selector: ".grupo.lutador:not(.treinador) h2", value: "البيانات التنافسية" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(1)", value: "الخبرة في المنافسات" },
          { selector: "#expCompetitiva option[value='nao']", value: "لا" },
          { selector: "#expCompetitiva option[value='amador']", value: "هاوٍ" },
          { selector: "#expCompetitiva option[value='profissional']", value: "محترف" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(2)", value: "فئة الوزن" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(3)", value: "الطول (سم)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(4)", value: "الوزن (كغ)" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(5)", value: "السجل (مثال: 10-2-1)" },
          { selector: "#cartel", type: "placeholder", value: "فوز-خسارة-تعادل" },
          { selector: ".grupo.lutador:not(.treinador) > label:nth-of-type(6)", value: "تصنيف وورلد كومبات" },
          { selector: ".grupo.seguranca h2", value: "مجال الأمن" },
          { selector: ".grupo.seguranca > label:nth-of-type(1)", value: "الشهادات" },
          { selector: ".grupo.seguranca > label:nth-of-type(2)", value: "الخبرة" },
          { selector: ".grupo.empresa.academia h2", value: "شركة / أكاديمية" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(1)", value: "اسم الشركة/الأكاديمية" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(2)", value: "النوع" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(3)", value: "عدد الرياضيين" },
          { selector: ".grupo.empresa.academia > label:nth-of-type(4)", value: "الموقع الإلكتروني" },
          { selector: "#website", type: "placeholder", value: "https://..." },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros h2", value: "معلومات إضافية" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(1)", value: "متاح للفعاليات" },
          { selector: "#disponibilidade option[value='sim']", value: "نعم" },
          { selector: "#disponibilidade option[value='nao']", value: "لا" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(2)", value: "الاهتمام بالدورات" },
          { selector: "#interesseCursos option[value='sim']", value: "نعم" },
          { selector: "#interesseCursos option[value='nao']", value: "لا" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(3)", value: "إنستغرام" },
          { selector: "#instagram", type: "placeholder", value: "@اسمك" },
          { selector: ".grupo.lutador.treinador.seguranca.empresa.academia.arbitro.promotor.outros > label:nth-of-type(4)", value: "الهدف" },
          { selector: "#registrarForm button[type='submit']", value: "تسجيل" }
        ]
      }
    }
  }
};

function getCurrentPageName() {
  const path = window.location.pathname.split("/").pop();
  return path || "index.html";
}

function getStoredLanguage() {
  const stored = localStorage.getItem(WECL_LANG_STORAGE_KEY);
  return WECL_SUPPORTED_LANGUAGES.includes(stored) ? stored : "pt";
}

function getLanguageConfig(language = getStoredLanguage()) {
  return WECL_TRANSLATIONS[language] || WECL_TRANSLATIONS.pt;
}

function translateWithRules(rules = []) {
  for (const rule of rules) {
    const nodes = document.querySelectorAll(rule.selector);
    nodes.forEach((node) => {
      if (rule.type === "html") {
        node.innerHTML = rule.value;
        return;
      }

      if (rule.type === "placeholder") {
        node.setAttribute("placeholder", rule.value);
        return;
      }

      node.textContent = rule.value;
    });
  }
}

function applyCommonTranslations(language) {
  const { common, languageLabel } = getLanguageConfig(language);
  document.documentElement.lang = language === "pt" ? "pt-BR" : language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  const commonRules = [
    { selector: "header nav > a[href='./sobre.html']", value: common.navAbout },
    { selector: "header nav > a[href='./competicoes.html']", value: common.navCompetitions },
    { selector: "header nav > a[href='./rankings.html']", value: common.navRankings },
    { selector: "header nav > a[href='./login.html']", value: common.navLogin },
    { selector: "header nav > a.btn[href='./registrar.html']", value: common.navRegister },
    { selector: "footer", value: common.footer },
    { selector: ".header-menu-label", value: common.headerMenu },
    { selector: ".auth-menu-panel a[href='./competicoes.html']", value: common.authCompetitions },
    { selector: ".auth-menu-panel a[href='./rankings.html']", value: common.authRankings },
    { selector: "#headerLogoutBtn", value: common.authLogout }
  ];

  translateWithRules(commonRules);

  const headerMenuToggle = document.querySelector(".header-menu-toggle");
  if (headerMenuToggle) {
    headerMenuToggle.setAttribute("aria-label", common.headerMenu);
  }

  const dashboardLink = document.querySelector(".auth-menu-panel a[href*='dashboard']");
  if (dashboardLink) {
    dashboardLink.textContent = common.authDashboard;
  }

  const select = document.querySelector(".language-switcher select");
  if (select) {
    select.setAttribute("aria-label", languageLabel);
  }
}

function applyPageTranslations(language) {
  const pageName = getCurrentPageName();
  const pageConfig = getLanguageConfig(language).pages[pageName];
  if (!pageConfig) return;

  if (pageConfig.title) {
    document.title = pageConfig.title;
  }

  translateWithRules(pageConfig.rules);
}

function applyTranslations(language = getStoredLanguage()) {
  applyCommonTranslations(language);
  applyPageTranslations(language);
}

function setLanguage(language) {
  const normalizedLanguage = WECL_SUPPORTED_LANGUAGES.includes(language) ? language : "pt";
  localStorage.setItem(WECL_LANG_STORAGE_KEY, normalizedLanguage);
  applyTranslations(normalizedLanguage);
  document.dispatchEvent(new CustomEvent("wecl:languagechange", { detail: { language: normalizedLanguage } }));
}

function createLanguageSwitcher() {
  const nav = document.querySelector("header nav");
  if (!nav || nav.querySelector(".language-switcher")) return;

  const currentLanguage = getStoredLanguage();
  const config = getLanguageConfig(currentLanguage);

  const wrapper = document.createElement("div");
  wrapper.className = "language-switcher";

  const select = document.createElement("select");
  select.setAttribute("aria-label", config.languageLabel);

  for (const language of WECL_SUPPORTED_LANGUAGES) {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = config.languageNames[language];
    option.selected = language === currentLanguage;
    select.appendChild(option);
  }

  select.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });

  wrapper.appendChild(select);
  const mobilePanel = nav.matches(".header-menu")
    ? nav.querySelector(":scope > .header-menu-panel")
    : null;

  if (mobilePanel) {
    nav.insertBefore(wrapper, mobilePanel);
  } else {
    nav.appendChild(wrapper);
  }
}

function posicionarLanguageSwitcher() {
  const nav = document.querySelector("header nav");
  const switcher = nav?.querySelector(".language-switcher");
  if (!nav || !switcher) return;

  const mobilePanel = nav.matches(".header-menu")
    ? nav.querySelector(":scope > .header-menu-panel")
    : null;

  if (mobilePanel) {
    nav.insertBefore(switcher, mobilePanel);
    return;
  }

  nav.appendChild(switcher);
}

window.WECL_I18N = {
  t(key) {
    const config = getLanguageConfig(getStoredLanguage());
    return key.split(".").reduce((result, part) => result?.[part], config) || "";
  },
  getLanguage: getStoredLanguage,
  setLanguage
};

document.addEventListener("DOMContentLoaded", () => {
  createLanguageSwitcher();
  applyTranslations();
});

document.addEventListener("wecl:auth-menu-rendered", () => {
  applyTranslations();
});

document.addEventListener("wecl:header-menu-rendered", () => {
  posicionarLanguageSwitcher();
  applyTranslations();
});
