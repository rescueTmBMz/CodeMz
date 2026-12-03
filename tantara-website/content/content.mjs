// All copy lives here. Every string is L('English', 'Português').
export const L = (en, pt) => ({ en, pt });

export const site = {
  name: 'Tantara Development Insights',
  short: 'Tantara',
  tagline: L('Every coast has a story.', 'Cada costa tem uma história.'),
  sub: L(
    'Research, evaluation and learning for the coastal and island societies of the Indian Ocean.',
    'Investigação, avaliação e aprendizagem para as sociedades costeiras e insulares do Oceano Índico.'
  ),
  hq: L('Headquartered in Maputo, Mozambique', 'Sede em Maputo, Moçambique'),
  languages: L('English and Portuguese', 'Inglês e Português'),
  tbc: L('To be completed', 'A completar'),
};

export const nav = [
  { path: '/services/', label: L('Services', 'Serviços') },
  { path: '/regions/', label: L('Regions', 'Regiões') },
  { path: '/products/', label: L('Products', 'Produtos') },
  { path: '/about/', label: L('About', 'Sobre nós') },
  { path: '/contact/', label: L('Contact', 'Contacto') },
];

export const img = {
  hero: { f: 'maldives.webp', alt: L('Aerial view of Maldives atoll islands in turquoise water', 'Vista aérea de ilhas de um atol nas Maldivas, em águas turquesa') },
  dhow: { f: 'lamu-dhow.webp', alt: L('Traditional dhow at Lamu, Kenya', 'Dhow tradicional em Lamu, Quénia') },
  stone: { f: 'stone-town.webp', alt: L('Stone Town waterfront, Zanzibar', 'Frente marítima de Stone Town, Zanzibar') },
  sail: { f: 'zanzibar-sail.webp', alt: L('Sailing boat at sunset off Stone Town, Zanzibar', 'Veleiro ao pôr do sol em Stone Town, Zanzibar') },
  baobab: { f: 'baobab.webp', alt: L('Avenue of the Baobabs, Madagascar', 'Avenida dos Embondeiros, Madagáscar') },
  seychelles: { f: 'seychelles.webp', alt: L("Granite boulders and sea at Anse Source d'Argent, Seychelles", "Rochas de granito e mar em Anse Source d'Argent, Seicheles") },
  stilt: { f: 'stilt-fishing.webp', alt: L('Stilt fishermen near Galle, Sri Lanka', 'Pescadores sobre estacas perto de Galle, Sri Lanka') },
  maputo: { f: 'maputo.webp', alt: L('Maputo seaside, Mozambique', 'Frente marítima de Maputo, Moçambique') },
};

export const credits = [
  'Maldives aerial view: Hotel Kaesong, CC BY-SA 2.0',
  'South Waterfront, Stone Town: Timothy A. Gonsalves, CC BY-SA 4.0',
  'Sail Boat Sunset, Stone Town: CC BY-SA 4.0',
  'Dhow, Lamu 1: CC BY-SA 4.0',
  'Avenue of the Baobabs, central axis: CC BY-SA 4.0',
  "Anse Source d'Argent, La Digue: CC BY-SA 4.0",
  'Stilt fishing near Galle, Sri Lanka: CC BY 4.0',
  'Maputo Seaside View: CC BY-SA 4.0',
].join(' · ');

export const about = {
  who: L(
    'Tantara Development Insights is a research, evaluation and learning company established in Maputo, Mozambique, working across the coastal and island societies of the Indian Ocean. The name means “story” or “history” in Malagasy. It captures a conviction that runs through everything we do: rigorous evidence and the lived stories of people and institutions are two halves of the same truth.',
    'A Tantara Development Insights é uma empresa de investigação, avaliação e aprendizagem sediada em Maputo, Moçambique, que trabalha nas sociedades costeiras e insulares do Oceano Índico. O nome significa “história” em malgaxe e traduz uma convicção que atravessa tudo o que fazemos: a evidência rigorosa e as histórias vividas de pessoas e instituições são duas metades da mesma verdade.'
  ),
  statement: L(
    'Rigorous evidence and lived stories are two halves of the same truth.',
    'Evidência rigorosa e histórias vividas são duas metades da mesma verdade.'
  ),
  vision: L(
    'A fairer and more locally rooted development future for the coastal and island regions of the Indian Ocean, where people, stories and evidence come together to shape lasting, positive change.',
    'Um futuro de desenvolvimento mais justo e enraizado localmente nas regiões costeiras e insulares do Oceano Índico, onde pessoas, histórias e evidência se unem para gerar mudança duradoura e positiva.'
  ),
  mission: L(
    'We help uncover and support meaningful change. By combining local knowledge, thoughtful research and powerful storytelling, we generate practical insights that advance inclusive development, stronger governance and climate-smart solutions, and leave our partners better equipped to learn and decide for themselves.',
    'Ajudamos a revelar e apoiar mudanças significativas. Combinando conhecimento local, investigação criteriosa e narrativa poderosa, geramos conhecimento prático que promove o desenvolvimento inclusivo, uma governação mais forte e soluções adaptadas ao clima, deixando os parceiros mais preparados para aprender e decidir por si.'
  ),
  closing: L(
    'We do not sell reports. We help partners see their context clearly, decide with confidence, and learn as they lead.',
    'Não vendemos relatórios. Ajudamos os parceiros a ver o seu contexto com clareza, a decidir com confiança e a aprender enquanto lideram.'
  ),
};

export const realities = [
  { t: L('A region treated as a periphery', 'Uma região tratada como periferia'),
    d: L('Coastal and island societies are analysed as a footnote to larger narratives. Programmes built on generic assumptions underperform. These places deserve analysis on their own terms.',
         'As sociedades costeiras e insulares são analisadas como nota de rodapé de narrativas maiores. Programas assentes em pressupostos genéricos têm desempenho fraco. Estes lugares merecem ser analisados nos seus próprios termos.') },
  { t: L('Evidence that is imported, not owned', 'Evidência importada, não apropriada'),
    d: L('When knowledge is extracted rather than co-produced, recommendations are politely received and quietly ignored. The most useful evidence is generated with people, not about them.',
         'Quando o conhecimento é extraído em vez de coproduzido, as recomendações são recebidas com cortesia e silenciosamente ignoradas. A evidência mais útil é gerada com as pessoas, não sobre elas.') },
  { t: L('Complexity that standard methods miss', 'Complexidade que os métodos habituais não captam'),
    d: L('Change in fragile, climate-exposed settings is rarely linear. Counting outputs against a logframe cannot say how, why or for whom change happened.',
         'A mudança em contextos frágeis e expostos ao clima raramente é linear. Contar produtos face a um quadro lógico não diz como, porquê ou para quem a mudança ocorreu.') },
  { t: L('Regional learning, left untapped', 'Aprendizagem regional por aproveitar'),
    d: L('Lessons from the Kenyan coast, Mauritius, the Maldives or northern Mozambique rarely travel. We turn comparison into an asset.',
         'As lições da costa queniana, de Maurícia, das Maldivas ou do norte de Moçambique raramente circulam. Transformamos a comparação num ativo.') },
];

export const services = [
  { slug: 'political-economy', img: 'stone',
    t: L('Political economy analysis & contextual research', 'Análise de economia política e investigação contextual'),
    s: L('Political economy analysis', 'Análise de economia política'),
    lead: L('We look beyond policy on paper to how power, relationships, institutions and history decide what happens on the ground.',
            'Olhamos para além da política no papel: como o poder, as relações, as instituições e a história determinam o que acontece no terreno.'),
    body: L('We blend desk research with fieldwork, drawing on interviews, participatory methods and systems thinking to surface local dynamics, informal rules and community perspectives. Partners design programmes and policies that fit real-world conditions and avoid the blind spots that sink technically sound but politically naive interventions.',
            'Combinamos pesquisa documental e trabalho de campo, com entrevistas, métodos participativos e pensamento sistémico, para trazer à superfície dinâmicas locais, regras informais e perspetivas comunitárias. Os parceiros desenham programas e políticas ajustados à realidade e evitam os pontos cegos que fazem falhar intervenções tecnicamente sólidas mas politicamente ingénuas.'),
    items: [
      L('Country- and sector-level political economy analyses (PEAs)', 'Análises de economia política (PEA) a nível de país e de setor'),
      L('Stakeholder and power mapping', 'Mapeamento de partes interessadas e de poder'),
      L('Conflict-sensitivity and fragility assessments', 'Avaliações de sensibilidade ao conflito e de fragilidade'),
      L('Social, cultural and institutional analysis', 'Análise social, cultural e institucional'),
      L('Context scans for adaptive and politically informed programming', 'Análises de contexto para programação adaptativa e politicamente informada'),
    ] },
  { slug: 'evaluation', img: 'dhow',
    t: L('Complexity-aware evaluations & assessments', 'Avaliações sensíveis à complexidade'),
    s: L('Complexity-aware evaluation', 'Avaliação sensível à complexidade'),
    lead: L('Evaluations that explain not just what changed, but how and why it happened, and for whom.',
            'Avaliações que explicam não só o que mudou, mas como e porquê, e para quem.'),
    body: L('We combine systems thinking, participatory methods and a strong learning focus, tailored to the stage and purpose of each assignment: from a formative review to a final evaluation to an embedded learning system for an adaptive programme.',
            'Combinamos pensamento sistémico, métodos participativos e forte foco na aprendizagem, adaptados à fase e ao objetivo de cada trabalho: de uma revisão formativa a uma avaliação final ou a um sistema de aprendizagem integrado num programa adaptativo.'),
    items: [
      L('Theory-based and utilisation-focused evaluations', 'Avaliações baseadas na teoria e focadas na utilização'),
      L('Outcome Harvesting and Contribution Analysis', 'Colheita de Resultados e Análise de Contribuição'),
      L('Most Significant Change (MSC) storytelling', 'Narrativas de Mudança Mais Significativa (MSC)'),
      L('Qualitative Comparative Analysis (QCA) and mixed-methods designs', 'Análise Comparativa Qualitativa (QCA) e desenhos de métodos mistos'),
      L('Developmental, formative, midline and endline evaluations', 'Avaliações de desenvolvimento, formativas, intercalares e finais'),
      L('Embedded MEL support for adaptive learning agendas', 'Apoio integrado de MEL para agendas de aprendizagem adaptativa'),
    ] },
  { slug: 'data-insight', img: 'sail',
    t: L('Data & insight services', 'Serviços de dados e conhecimento'),
    s: L('Data and insight', 'Dados e conhecimento'),
    lead: L('We turn raw data into analysis that supports learning, communication and decision-making.',
            'Transformamos dados em bruto em análise que apoia a aprendizagem, a comunicação e a decisão.'),
    body: L('Our team pairs strong technical skills in analysis, cleaning and visualisation with deep understanding of local context across the Indian Ocean. Whether the task is strengthening a MEL system, designing a survey or building tools for evidence-based planning, data must be both rigorous and relevant.',
            'A nossa equipa alia sólidas competências técnicas de análise, limpeza e visualização a um profundo conhecimento do contexto local no Oceano Índico. Seja para reforçar um sistema de MEL, desenhar um inquérito ou criar ferramentas de planeamento baseado em evidência, os dados têm de ser rigorosos e relevantes.'),
    items: [
      L('Reviews of existing data and strategies for better use', 'Revisões de dados existentes e estratégias para melhor os utilizar'),
      L('Quantitative and qualitative data analysis', 'Análise de dados quantitativos e qualitativos'),
      L('Survey and study design: sampling, tools, implementation support', 'Desenho de inquéritos e estudos: amostragem, instrumentos, apoio à implementação'),
      L('Data cleaning, structuring and quality assurance', 'Limpeza, estruturação e garantia de qualidade de dados'),
      L('Dashboards and data visualisations', 'Painéis e visualizações de dados'),
      L('Insight briefs, learning products and communication tools', 'Notas de síntese, produtos de aprendizagem e ferramentas de comunicação'),
    ] },
];

export const products = [
  { slug: 'reform-reality-checks', svc: 'political-economy',
    t: L('Reform Reality Checks', 'Verificações da Realidade das Reformas'),
    d: L('Trace the gap between national policy commitments and implementation by local authorities and service providers.',
         'Identificar a distância entre os compromissos de política nacional e a implementação por autoridades locais e prestadores de serviços.') },
  { slug: 'opportunity-mapping', svc: 'political-economy',
    t: L('Development Opportunity Mapping', 'Mapeamento de Oportunidades de Desenvolvimento'),
    d: L('Identify where unmet needs, government priorities, donor funding and credible local partners intersect.',
         'Identificar onde se cruzam necessidades por satisfazer, prioridades governamentais, financiamento de doadores e parceiros locais credíveis.') },
  { slug: 'country-briefs', svc: 'data-insight',
    t: L('Country & Context Briefs', 'Notas de País e de Contexto'),
    d: L('Track shifts in policy, institutions, local economies and operating conditions relevant to a client’s work.',
         'Acompanhar mudanças em políticas, instituições, economias locais e condições de operação relevantes para o trabalho do cliente.') },
  { slug: 'readiness-assessments', svc: 'evaluation',
    t: L('Institutional Readiness Assessments', 'Avaliações de Prontidão Institucional'),
    d: L('Assess whether mandates, incentives, resources and relationships are in place to deliver a proposed intervention.',
         'Avaliar se mandatos, incentivos, recursos e relações estão reunidos para concretizar uma intervenção proposta.') },
  { slug: 'comparative-policy-studies', svc: 'political-economy',
    t: L('Comparative Policy Studies', 'Estudos Comparados de Políticas'),
    d: L('Examine why similar approaches produce different results across coastal and island settings, and what lessons can travel.',
         'Examinar porque é que abordagens semelhantes produzem resultados diferentes em contextos costeiros e insulares, e que lições podem viajar.') },
  { slug: 'learning-partnerships', svc: 'evaluation',
    t: L('Strategic Learning Partnerships', 'Parcerias de Aprendizagem Estratégica'),
    d: L('Combine periodic PEA, outcome monitoring and facilitated reflection to help programmes adapt as conditions change.',
         'Combinar PEA periódica, monitorização de resultados e reflexão facilitada para ajudar os programas a adaptar-se à mudança de condições.') },
];

export const process = [
  L('Understand the system', 'Compreender o sistema'),
  L('Assess policy options', 'Avaliar opções de política'),
  L('Map pathways to change', 'Mapear caminhos de mudança'),
  L('Develop strategies for influence', 'Desenvolver estratégias de influência'),
  L('Monitor, learn and adapt', 'Monitorizar, aprender e adaptar'),
];

export const regions = {
  io: {
    slug: 'indian-ocean',
    name: L('Tantara Indian Ocean', 'Tantara Oceano Índico'),
    lead: L('Shared geography does not mean shared political or institutional realities. Our advantage is working across them.',
            'Geografia partilhada não significa realidades políticas ou institucionais partilhadas. A nossa vantagem é trabalhar entre elas.'),
    sub: [
      { slug: 'swahili-coast', img: 'dhow',
        t: L('The Swahili Coast', 'A Costa Suaíli'),
        c: L('Kenya · Tanzania · Mozambique', 'Quénia · Tanzânia · Moçambique'),
        d: L('Centuries of trade and cultural exchange meet decentralisation, displacement and natural-resource pressure. We strengthen governance, inclusive growth and accountability in communities exposed to climate stress.',
             'Séculos de comércio e intercâmbio cultural encontram a descentralização, o deslocamento e a pressão sobre os recursos naturais. Reforçamos a governação, o crescimento inclusivo e a prestação de contas em comunidades expostas ao stress climático.') },
      { slug: 'wio-islands', img: 'baobab',
        t: L('Western Indian Ocean Islands', 'Ilhas do Oceano Índico Ocidental'),
        c: L('Comoros · Madagascar · Mauritius · Seychelles', 'Comores · Madagáscar · Maurícia · Seicheles'),
        d: L('From fragile service delivery in Madagascar and Comoros to social protection and reform in Mauritius and Seychelles, we connect island lessons so they are shared, not siloed.',
             'Da frágil prestação de serviços em Madagáscar e nas Comores à proteção social e reforma na Maurícia e nas Seicheles, ligamos as lições insulares para que sejam partilhadas e não isoladas.') },
      { slug: 'maritime-south-asia', img: 'stilt',
        t: L('Maritime South Asia', 'Ásia do Sul Marítima'),
        c: L('Maldives · Sri Lanka', 'Maldivas · Sri Lanka'),
        d: L('Post-conflict recovery and local governance in Sri Lanka. Decentralisation, youth engagement and climate adaptation across the widely dispersed islands of the Maldives.',
             'Recuperação pós-conflito e governação local no Sri Lanka. Descentralização, envolvimento dos jovens e adaptação climática nas ilhas amplamente dispersas das Maldivas.') },
    ],
  },
  ca: {
    slug: 'central-asia',
    name: L('Tantara Central Asia', 'Tantara Ásia Central'),
    lead: L('Regional proposition and sub-regional profiles to be completed.', 'Proposta regional e perfis sub-regionais a completar.'),
  },
};

export const questions = [
  { c: L('Kenya · Tanzania', 'Quénia · Tanzânia'), t: L('Governance & service delivery', 'Governação e prestação de serviços'),
    d: L('How do local mandates, financing and institutional incentives shape education and other public services?', 'Como moldam os mandatos locais, o financiamento e os incentivos institucionais a educação e outros serviços públicos?') },
  { c: L('Mauritius · Seychelles', 'Maurícia · Seicheles'), t: L('Coastal economies & livelihoods', 'Economias costeiras e meios de subsistência'),
    d: L('Who gains from tourism and coastal investment, and how are competing claims to land and marine resources negotiated?', 'Quem ganha com o turismo e o investimento costeiro, e como se negoceiam reivindicações concorrentes sobre terra e recursos marinhos?') },
  { c: L('Northern Mozambique', 'Norte de Moçambique'), t: L('Displacement & local institutions', 'Deslocamento e instituições locais'),
    d: L('How do displacement, insecurity and investment reshape livelihoods, local authority and access to services?', 'Como reconfiguram o deslocamento, a insegurança e o investimento os meios de subsistência, a autoridade local e o acesso a serviços?') },
  { c: L('Madagascar · Comoros', 'Madagáscar · Comores'), t: L('Climate & natural resource governance', 'Clima e governação de recursos naturais'),
    d: L('How do customary institutions, local government and livelihood needs shape conservation and adaptation?', 'Como moldam as instituições costumeiras, o governo local e as necessidades de subsistência a conservação e a adaptação?') },
  { c: L('Maldives', 'Maldivas'), t: L('Decentralisation & island resilience', 'Descentralização e resiliência insular'),
    d: L('What can island councils realistically deliver on climate adaptation given their mandates, resources and central government relationships?', 'O que podem realisticamente fazer os conselhos insulares em adaptação climática, dados os seus mandatos, recursos e relações com o governo central?') },
  { c: L('Sri Lanka', 'Sri Lanka'), t: L('Social policy & economic inclusion', 'Política social e inclusão económica'),
    d: L('How do economic pressures and policy responses affect access to work, social protection and opportunities for young people?', 'Como afetam as pressões económicas e as respostas políticas o acesso ao trabalho, à proteção social e às oportunidades para os jovens?') },
];

export const values = [
  { t: L('Equity', 'Equidade'), d: L('We design research to hear from those most often excluded, and hold ourselves accountable for whose interests our findings serve.', 'Desenhamos a investigação para ouvir quem mais vezes é excluído e assumimos a responsabilidade pelos interesses que as nossas conclusões servem.') },
  { t: L('Contextual integrity', 'Integridade contextual'), d: L('Insight that ignores context can be actively misleading. Everything we deliver is relevant, respectful and rooted in place.', 'Conhecimento que ignora o contexto pode induzir em erro. Tudo o que entregamos é relevante, respeitoso e enraizado no lugar.') },
  { t: L('Analytical rigour', 'Rigor analítico'), d: L('Qualitative, quantitative and narrative approaches that withstand scrutiny. Rigour is a form of respect.', 'Abordagens qualitativas, quantitativas e narrativas que resistem ao escrutínio. O rigor é uma forma de respeito.') },
  { t: L('Transformative learning', 'Aprendizagem transformadora'), d: L('Reflection and adaptation are central, not an afterthought. We strengthen partners’ own capacity to learn as they go.', 'Reflexão e adaptação são centrais, não um complemento. Reforçamos a capacidade dos parceiros de aprenderem pelo caminho.') },
  { t: L('Partnership & trust', 'Parceria e confiança'), d: L('Transparent, collaborative and long-term. We would rather build trust that endures than win a single assignment.', 'Transparência, colaboração e visão de longo prazo. Preferimos construir confiança duradoura a ganhar um único contrato.') },
];

export const crosscut = [
  { t: L('Gender equality & social inclusion', 'Igualdade de género e inclusão social'), d: L('A gender and inclusion lens at every stage, from design to data collection to recommendations. Analysis that averages away inequality tends to entrench it.', 'Uma lente de género e inclusão em todas as fases, do desenho à recolha de dados e às recomendações. Uma análise que dilui a desigualdade tende a perpetuá-la.') },
  { t: L('Localisation & leadership from the region', 'Localização e liderança a partir da região'), d: L('We prioritise staff, consultants and partners based in the countries and communities we serve, and invest in long-term relationships with regional experts.', 'Damos prioridade a equipa, consultores e parceiros sediados nos países e comunidades que servimos e investimos em relações de longo prazo com especialistas regionais.') },
  { t: L('Private sector engagement', 'Envolvimento do setor privado'), d: L('We examine how enterprises and investors can contribute to livelihoods, climate resilience and social outcomes, and design partnerships that align commercial and development goals.', 'Examinamos como empresas e investidores podem contribuir para meios de subsistência, resiliência climática e resultados sociais, e desenhamos parcerias que alinham objetivos comerciais e de desenvolvimento.') },
];

export const why = [
  { t: L('Regional reach, local roots', 'Alcance regional, raízes locais'), d: L('Led from within the region, working across the whole Indian Ocean rim.', 'Liderada a partir da região, a trabalhar em toda a orla do Oceano Índico.') },
  { t: L('Rigour with honesty', 'Rigor com honestidade'), d: L('We tell clients what we find, not what is comfortable to hear.', 'Dizemos aos clientes o que encontramos, não o que é confortável ouvir.') },
  { t: L('Built for complexity', 'Feita para a complexidade'), d: L('Methods designed for fragile, fast-changing, climate-exposed settings.', 'Métodos concebidos para contextos frágeis, em rápida mudança e expostos ao clima.') },
  { t: L('Insight that travels', 'Conhecimento que viaja'), d: L('Isolated projects become a shared body of knowledge that compounds over time.', 'Projetos isolados tornam-se um corpo de conhecimento partilhado que se acumula ao longo do tempo.') },
];

export const contact = {
  lead: L('Tell us about the question you are trying to answer.', 'Conte-nos a questão a que procura responder.'),
  audience: L('For development agencies, public institutions, international financial institutions, research organisations and other partners.',
              'Para agências de desenvolvimento, instituições públicas, instituições financeiras internacionais, organizações de investigação e outros parceiros.'),
  note: L('Verified contact details will be published on company registration.', 'Os contactos verificados serão publicados após o registo da empresa.'),
  form: {
    name: L('Name', 'Nome'), email: L('Email', 'Email'), org: L('Organisation', 'Organização'),
    msg: L('How can we help?', 'Como podemos ajudar?'), send: L('Send enquiry', 'Enviar pedido'),
    required: L('Please complete this field.', 'Preencha este campo.'),
    badEmail: L('Enter a valid email address.', 'Indique um email válido.'),
    ok: L('Thank you. We will be in touch.', 'Obrigado. Entraremos em contacto.'),
    fail: L('Something went wrong. Please try again later.', 'Ocorreu um erro. Tente novamente mais tarde.'),
  },
};

export const privacy = {
  t: L('Privacy notice', 'Aviso de privacidade'),
  body: L('The privacy notice is being prepared and will be published after legal review.', 'O aviso de privacidade está em preparação e será publicado após revisão jurídica.'),
};

export const ui = {
  learn: L('Learn more', 'Saber mais'),
  explore: L('Explore our work', 'Conheça o nosso trabalho'),
  why: L('Why we exist', 'Porque existimos'),
  touch: L('Get in touch', 'Contacte-nos'),
  start: L('Start a conversation', 'Iniciar uma conversa'),
  skip: L('Skip to content', 'Saltar para o conteúdo'),
  menu: L('Menu', 'Menu'),
  core: L('Core services', 'Serviços principais'),
  related: L('Related service', 'Serviço relacionado'),
  all: L('All products', 'Todos os produtos'),
  eyebrow: {
    who: L('Who we are', 'Quem somos'), case: L('The case for Tantara', 'A razão de ser da Tantara'),
    what: L('What we do', 'O que fazemos'), where: L('Where we work', 'Onde trabalhamos'),
    vision: L('Our vision', 'A nossa visão'), values: L('Our values', 'Os nossos valores'),
    cross: L('Across everything we do', 'Em tudo o que fazemos'), products: L('Selected products', 'Produtos selecionados'),
    questions: L('Questions we could explore', 'Questões que podemos explorar'), whyp: L('Why partner with us', 'Porquê trabalhar connosco'),
    flow: L('From context to change', 'Do contexto à mudança'), photos: L('Photographs from Wikimedia Commons, used under free licences:', 'Fotografias da Wikimedia Commons, usadas ao abrigo de licenças livres:'),
  },
  h: {
    case: L('Four realities. One company built for them.', 'Quatro realidades. Uma empresa feita para elas.'),
    services: L('Three capabilities. Built to work together.', 'Três capacidades. Feitas para funcionar em conjunto.'),
    regions: L('Three shores of one ocean.', 'Três margens de um só oceano.'),
    values: L('Values that are not decoration.', 'Valores que não são decoração.'),
    products: L('Research that informs decisions.', 'Investigação que informa decisões.'),
    questions: L('Questions worth asking.', 'Questões que vale a pena colocar.'),
    why: L('Why partner with Tantara.', 'Porquê a Tantara.'),
  },
  legal: L('Registered name, legal form, NUIT and commercial registration: to be completed on registration.', 'Denominação, forma jurídica, NUIT e registo comercial: a completar após o registo.'),
};
