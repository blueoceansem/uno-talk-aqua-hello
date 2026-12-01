// Landing page copy, kept verbatim from the client's brief. Do not reword.

// Destinations for the calls to action. Replace once the real links are known.
export const SIGNUP_URL: string = "#planos";
export const DOCS_URL: string = "#";
export const VSL_EMBED_URL: string = "https://www.youtube-nocookie.com/embed/ea9LPqGfc-E";

export const navigation = {
  label: "Navegação principal",
  items: [
    { label: "Infraestrutura", href: "#infraestrutura" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Planos", href: "#planos" },
    { label: "Perguntas", href: "#perguntas" },
  ],
};

export const hero = {
  eyebrow: "API de WhatsApp para SaaS, revendedores e automações.",
  headlineStart: "API de WhatsApp para você que está cansado de ",
  headlineHighlight: "pagar caro por cada número conectado.",
  subheadline:
    "Reduza em até 30% as quedas de conexão dos seus números com uma infraestrutura semelhante à API oficial, escalonamento automático, filas de mensagens e proxy rotativo. Economize até 70% por instância, conforme o volume contratado.",
  primaryCta: "Testar grátis por 7 dias",
  secondaryCta: "Ver documentação da API",
  highlights: [
    "Até 70% de desconto por volume",
    "Infraestrutura para reduzir interrupções",
    "Teste grátis por 7 dias",
  ],
};

export const vsl = {
  eyebrow: "Conheça a UnoTalk",
  headline: "Sua API atual está custando mais do que deveria?",
  subheadline:
    "Conheça a estrutura da UnoTalk e descubra como reduzir custos, gerenciar instâncias e ter mais controle sobre suas conexões.",
  cta: "Quero testar a UnoTalk grátis",
};

export const pains = {
  headline: "Você paga caro pela API e ainda precisa lidar com conexões caindo?",
  subheadline: "Seu SaaS não deveria perder margem e tempo técnico para manter números conectados.",
  items: [
    {
      title: "Cada novo cliente aumenta sua conta.",
      text: "Custos elevados por instância reduzem a margem dos seus contratos.",
    },
    {
      title: "Sua API cai. Seu cliente cobra.",
      text: "Interrupções de conexão prejudicam as automações e geram chamados de suporte.",
    },
    {
      title: "Seu desenvolvedor virou suporte de WhatsApp.",
      text: "Investigar conexões consome horas que poderiam ser dedicadas ao seu produto.",
    },
  ],
  cta: "Sua API atual está dando trabalho? Teste a UnoTalk grátis por 7 dias.",
};

export const infrastructure = {
  headline: "Uma infraestrutura para escalar sem transformar cada instância em um problema.",
  subheadline: "Mais controle sobre conexões, mensagens e automações em uma única API.",
  items: [
    {
      title: "Estrutura semelhante à API oficial",
      text: "Requisições, respostas e payloads semelhantes aos padrões da API oficial para facilitar integrações e migrações.",
    },
    {
      title: "Escalonamento automático",
      text: "Recursos ajustados conforme a demanda da operação.",
    },
    {
      title: "Filas de mensagens",
      text: "Preservação de mensagens durante interrupções temporárias para processamento após o restabelecimento.",
    },
    {
      title: "Proxy rotativo",
      text: "Distribuição das conexões entre diferentes IPs.",
    },
    {
      title: "Gestão de instâncias e webhooks",
      text: "Acompanhe sessões e integre eventos de mensagens ao seu sistema.",
    },
    {
      title: "Integrações",
      text: "Compatibilidade com n8n, Make e Zapier.",
    },
  ],
  cta: "Testar minha integração grátis por 7 dias",
};

export const socialProof = {
  headline: "Quem utiliza a UnoTalk já conhece a diferença.",
  subheadline: "Veja o que profissionais relatam sobre a experiência com a plataforma.",
  items: [
    {
      name: "Fabrício Lino",
      role: "CEO",
      text: "Recomenda a UnoTalk e destaca sua satisfação com a API.",
      avatar: "/cases/fabricio-lino.png",
      logo: "/cases/e-consorcio.png",
    },
    {
      name: "Márcio Mourão",
      role: "Professor",
      text: "Relata uma integração com o Mautic funcionando bem e elogia o suporte.",
      avatar: "/cases/marcio-mourao.jpg",
      logo: "/cases/portal-da-producao.png",
    },
    {
      name: "Yuri Gomes",
      role: "CEO",
      text: "Destaca novas possibilidades para reconstruir seus serviços utilizando a API.",
      avatar: "/cases/yuri-gomes.jpg",
      logo: "/cases/organus.png",
    },
    {
      name: "Anderson Tamborim",
      role: "Diretor",
      text: "Relata que a plataforma atendeu às suas expectativas.",
      avatar: "/cases/anderson-tamborim.png",
      logo: "/cases/anderson-tamborim-logo.png",
    },
    {
      name: "Karytonn Dev",
      role: "Programador",
      text: "Destaca estabilidade, rapidez e qualidade do suporte em uma aplicação crítica.",
      avatar: "/cases/karytonn-dev.jpg",
      logo: "/cases/karytonn-dev-logo.png",
    },
  ],
  cta: "Quero testar a UnoTalk por 7 dias",
};

export const pricing = {
  headline: "Teste a UnoTalk por 7 dias antes de conectar toda a sua operação.",
  subheadline:
    "Valide a API no seu SaaS, teste as funcionalidades e depois escolha o plano ideal para sua quantidade de instâncias.",
  plans: [
    {
      name: "Starter",
      pricePrefix: "",
      price: "R$ 59",
      priceSuffix: "/mês",
      features: [
        "1 número de WhatsApp",
        "Envios ilimitados, sujeitos às regras de uso",
        "Recursos do plano",
        "Teste grátis por 7 dias",
      ],
      cta: "Testar uma instância grátis",
      featured: false,
    },
    {
      name: "Business",
      pricePrefix: "A partir de",
      price: "R$ 18",
      priceSuffix: "/instância",
      features: [
        "Múltiplos números",
        "Recursos do Starter",
        "Até 70% de desconto por volume",
        "Valor por instância sujeito à quantidade contratada",
      ],
      cta: "Começar teste grátis por 7 dias",
      featured: true,
    },
  ],
  support: "Experimente a integração antes de escolher o plano para sua operação.",
};

export const faq = {
  headline: "Sua operação precisa de uma API melhor. Teste antes de contratar.",
  items: [
    {
      question: "A UnoTalk utiliza a API oficial do WhatsApp?",
      answer:
        "Não. É uma API não oficial, com estrutura de requisições e respostas semelhante à oficial.",
    },
    {
      question: "A UnoTalk elimina as quedas de conexão?",
      answer:
        "Não. A infraestrutura foi desenvolvida para reduzir interrupções, mas não garante disponibilidade ininterrupta.",
    },
    {
      question: "Existe risco de banimento?",
      answer:
        "Sim. O uso de uma API não oficial envolve riscos de bloqueio e restrição do WhatsApp.",
    },
    {
      question: "Funciona com n8n, Make e Zapier?",
      answer: "Sim. A UnoTalk oferece compatibilidade com essas ferramentas.",
    },
    {
      question: "Posso conectar vários números?",
      answer: "Sim. A plataforma permite gerenciar múltiplas instâncias.",
    },
    {
      question: "Quanto tempo dura o teste grátis?",
      answer: "7 dias.",
    },
  ],
};

export const finalCall = {
  headline: "Seu próximo cliente não precisa significar mais uma instância cara.",
  subheadline:
    "Teste a UnoTalk por 7 dias. Conecte seu número, valide suas automações e conheça a infraestrutura antes de contratar.",
  stepsLabel: "Como começar",
  steps: [
    "Crie sua conta e inicie o teste gratuito.",
    "Conecte seu primeiro número de WhatsApp.",
    "Configure sua integração com a documentação da API.",
    "Teste mensagens, webhooks e conexões antes de ampliar a operação.",
  ],
  primaryCta: "Começar meus 7 dias grátis",
  secondaryCta: "Ver documentação da API",
};
