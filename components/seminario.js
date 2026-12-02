/**
 * @file components/seminario.js
 * @description Módulo de dados e renderização modular da página do II Seminário Meninas e Mulheres Cientistas (2026).
 *
 * Arquitetura e Boas Práticas:
 * - Padrão Module / Data-Driven UI: toda a estrutura de dados do evento (topo, sobre, programação, roda de conversa,
 *   mural Padlet, local/mapa e informações para participantes) fica centralizada em `SEMINARIO_CONFIG`.
 * - Desacoplamento e Reutilização (DRY): funções puras geram cada um dos 7 blocos da página e convertem
 *   automaticamente a URL oficial do Padlet em URL de incorporação (`padlet.com/embed/<id>`).
 * - Isolamento Visual: utiliza o escopo `.seminario-2026` combinado estritamente com a paleta oficial `memc` declarada no topo do `index.html`.
 */

/**
 * URL oficial do Mural da Rede no Padlet (fonte única de verdade reutilizada no Topo e no Bloco 5).
 */
const URL_PADLET_REDE = 'https://padlet.com/elizabetesantiago/meninas-e-mulheres-cientistas-dvwwxk9e5fcbidxe';

/**
 * Configuração centralizada do II Seminário Meninas e Mulheres Cientistas.
 * Para atualizar imagens, links, programação ou endereço detalhado quando disponíveis,
 * basta editar os campos deste objeto.
 */
const SEMINARIO_CONFIG = {
    topo: {
        chamada: 'ENCONTRO DA REDE',
        titulo: 'II Seminário Meninas e Mulheres Cientistas: Tecendo Redes em São Paulo e Minas Gerais',
        dataLocal: '04 e 05 de dezembro de 2026 · UFSCar, São Carlos (SP)',
        arteDesktop: 'img/seminario/seminario-topo-1920x600.webp',
        arteLargura: 1920,
        arteAltura: 480,
        altArte: 'Encontro da Rede — II Seminário Meninas e Mulheres Cientistas, 04 e 05 de dezembro na UFSCar, São Carlos (SP)',
        linkCanvaReferencia: 'https://canva.link/8pypjgzxlphyp5o',
        linkMural: URL_PADLET_REDE
    },
    sobre: {
        titulo: 'Sobre o seminário',
        texto: 'O II Seminário Meninas e Mulheres Cientistas reúne pesquisadoras, pesquisadores, professoras e bolsistas das instituições e escolas que formam a Rede Meninas e Mulheres Cientistas em São Paulo e Minas Gerais. São dois dias para compartilhar pesquisas, atividades e experiências desenvolvidas pelos grupos, fortalecer a rede e pensar juntas os próximos passos.',
        cartazUrl: 'img/seminario/seminario-cartaz.webp',
        cartazLargura: 1080,
        cartazAltura: 1350,
        cartazAlt: 'Cartaz oficial do II Seminário Meninas e Mulheres Cientistas, 04 e 05 de dezembro de 2026, UFSCar São Carlos'
    },
    programacao: {
        titulo: 'Programação',
        pdfUrl: 'docs/seminario/ii-seminario-programacao-completa.pdf',
        pdfRotulo: 'Baixar programação completa (PDF)',
        localDestaque: 'Núcleo de Apoio à Pesquisa do Centro de Educação e Ciências Humanas (NAP-CECH) · UFSCar, São Carlos (SP)',
        dias: [
            {
                id: 'sexta-04-12',
                titulo: 'Dia 1',
                subtitulo: 'Sexta-feira, 04 de dezembro',
                itens: [
                    {
                        hora: 'MANHÃ',
                        atividade: 'Abertura oficial',
                        detalhes: ['GRUPOS DE TRABALHO - Pesquisadores da rede em diálogo'],
                        destaque: false
                    },
                    {
                        hora: '12h - 14h',
                        atividade: 'Intervalo para almoço',
                        destaque: false
                    },
                    {
                        hora: 'TARDE',
                        atividade: 'GRUPOS DE TRABALHO - Pesquisadores da rede em diálogo',
                        detalhes: ['Café de encerramento'],
                        destaque: false
                    }
                ]
            },
            {
                id: 'sabado-05-12',
                titulo: 'Dia 2',
                subtitulo: 'Sábado, 05 de dezembro',
                itens: [
                    {
                        hora: '09h',
                        atividade: 'Recepção e credenciamento',
                        destaque: false
                    },
                    {
                        hora: '10h',
                        atividade: 'Abertura do segundo dia de atividades',
                        destaque: false
                    },
                    {
                        hora: '10h30',
                        atividade: 'Visita guiada pelo campus da UFSCar',
                        destaque: false
                    },
                    {
                        hora: '12h',
                        atividade: 'Almoço',
                        destaque: false
                    },
                    {
                        hora: '13h30',
                        atividade: 'Roda de Conversa Meninas e Mulheres na Ciência',
                        linkAncora: '#roda-de-conversa',
                        linkTexto: 'saiba mais',
                        destaque: true
                    },
                    {
                        hora: '15h',
                        atividade: 'Coffee break',
                        destaque: false
                    },
                    {
                        hora: '15h30',
                        atividade: 'Rodas de conversa - bolsistas',
                        destaque: false
                    },
                    {
                        hora: '17h',
                        atividade: 'Encerramento',
                        destaque: false
                    }
                ]
            }
        ]
    },
    rodaConversa: {
        selo: 'Aberta à comunidade',
        titulo: 'Meninas e mulheres cientistas em rede: reflexões e trajetórias em ciências exatas',
        info: 'Sábado, 05 de dezembro · 13h30 · NAP-CECH, UFSCar São Carlos',
        destaque: 'Entrada livre, sem necessidade de inscrição prévia.',
        apresentacao: 'Uma conversa sobre trajetórias, desafios e caminhos de mulheres nas ciências exatas, com duas convidadas que constroem, na pesquisa e na prática, espaços para que mais meninas e mulheres façam ciência.',
        convidadas: [
            {
                id: 'edmara-viana',
                nome: 'Ma. Edmara Viana da Silva',
                iniciais: 'EV',
                foto: 'img/seminario/seminario-edmara-viana.webp',
                alt: 'Foto de Edmara Viana da Silva',
                bio: 'Doutoranda no Instituto de Ciências Matemáticas e de Computação (ICMC-USP) e mestra em Matemática pela USP, com bolsa da FAPESP. Licenciada em Matemática pela UNIFAL-MG, onde foi bolsista do PIBID e da Residência Pedagógica. É idealizadora da Comunidade Mulheres nas Exatas, iniciativa voltada ao fortalecimento da presença de mulheres nas áreas de STEM.'
            },
            {
                id: 'paloma-nascimento',
                nome: 'Profa. Dra. Paloma Nascimento dos Santos',
                iniciais: 'PN',
                foto: 'img/seminario/seminario-paloma-nascimento.webp',
                alt: 'Foto de Paloma Nascimento dos Santos',
                bio: 'Professora adjunta da Área de Ensino de Química do Instituto de Química da UFBA e do Programa de Pós-Graduação em Ensino, Filosofia e História das Ciências (PPGEFHC-UFBA). Doutora em Educação e Ensino de Ciências pela UFRGS. Pesquisa relações étnico-raciais e ensino de Química; raça, gênero e diversidades; e cultura pop, ciência e quadrinhos. Coordena o NEGRECI, núcleo de estudos sobre relações étnico-raciais e negritudes no ensino de ciências.'
            }
        ]
    },
    mural: {
        titulo: 'Mural da Rede',
        texto: 'Antes do encontro presencial, a Rede se apresenta no Padlet: são cartões de relato de experiência de todas as subsedes. Visite o mural, conheça os projetos e deixe seu comentário!',
        urlPadlet: URL_PADLET_REDE
    },
    local: {
        titulo: 'Local e como chegar',
        chamada: 'Confira onde acontece o encontro da rede!',
        nomeLocal: 'Núcleo de Apoio à Pesquisa do Centro de Educação e Ciências Humanas (NAP-CECH) · UFSCar, campus São Carlos',
        endereco: 'Rodovia Washington Luís (SP-310), km 235 — Campus São Carlos da UFSCar (Área Sul · Centro de Educação e Ciências Humanas - CECH), São Carlos - SP, CEP 13565-905',
        mapaEmbedUrl: 'https://www.google.com/maps?q=NAP-CECH+UFSCar+Sao+Carlos+SP&output=embed',
        mapaLinkExterno: 'https://www.google.com/maps/search/?api=1&query=NAP-CECH+UFSCar+Sao+Carlos+SP'
    },
    participantes: {
        titulo: 'Informações para participantes',
        inscricoesTexto: 'somente para quem vai participar presencialmente.',
        inscricoesUrl: 'https://eventos.softaliza.com.br/ii-seminario-meninas-e-mulheres-cientistas-em-rede',
        faixaDestaque: 'Roda de conversa do sábado (13h30): aberta à comunidade, entrada livre.',
        emailContato: 'redemeninasemulheres@gmail.com'
    }
};

/**
 * Converte uma URL padrão do Padlet (ex.: `https://padlet.com/usuario/titulo-ID`)
 * na URL oficial de incorporação (`https://padlet.com/embed/ID`).
 *
 * @param {string} urlBruta - URL completa do mural no Padlet
 * @returns {string} URL pronta para uso no atributo `src` do `<iframe>`
 */
function extrairUrlEmbedPadlet(urlBruta) {
    if (!urlBruta || typeof urlBruta !== 'string') return '';

    const limpa = urlBruta.trim().replace(/\/+$/, '');
    if (limpa.includes('padlet.com/embed/')) {
        return limpa;
    }

    const semQuery = limpa.split('?')[0];
    const ultimoSegmento = semQuery.split('/').pop() || '';
    const partes = ultimoSegmento.split('-');
    const idPadlet = partes[partes.length - 1];

    if (idPadlet && /^[a-zA-Z0-9]+$/.test(idPadlet)) {
        return `https://padlet.com/embed/${idPadlet}`;
    }

    return limpa;
}

/**
 * Rola suavemente até uma seção âncora interna dentro da página do II Seminário,
 * garantindo que a aba `ii-seminario` esteja ativa.
 *
 * @param {Event} event - Evento de clique
 * @param {string} idAncora - ID do elemento de destino (ex.: 'programacao', 'roda-de-conversa')
 */
function irParaSecaoSeminario(event, idAncora) {
    if (event) {
        event.preventDefault();
    }

    const secaoSeminario = document.getElementById('ii-seminario');
    if (secaoSeminario && secaoSeminario.classList.contains('hidden') && typeof mudarAba === 'function') {
        mudarAba('ii-seminario');
    }

    const alvo = document.getElementById(idAncora);
    if (alvo) {
        alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Gera a marcação HTML do Bloco 1: Topo da página.
 * Exibe a arte oficial (1920x480) sem cortes em proporção natural, seguida pela estrutura textual
 * solicitada (chamada pequena, título H1 e data/local) e pelos 3 botões de navegação rápida.
 *
 * @param {Object} topo - Dados do bloco de topo
 * @returns {string} HTML do Bloco 1
 */
function criarBlocoTopoHTML(topo) {
    return `
        <section class="sem-topo bg-white/95 backdrop-blur-md rounded-3xl shadow-xl border-2 border-neutral-200/90 overflow-hidden mb-10" aria-labelledby="sem-titulo">
            <!-- Arte oficial do cabeçalho em proporção natural (1920x480), sem recortes laterais -->
            <div class="w-full bg-memc-roxo-escuro">
                <img class="sem-topo__img"
                     src="${topo.arteDesktop}"
                     width="${topo.arteLargura}" height="${topo.arteAltura}"
                     alt="${topo.altArte}">
            </div>

            <!-- Estrutura textual oficial do Bloco 1 + barra de ações rápida -->
            <div class="sem-topo__texto px-5 sm:px-8 py-5 sm:py-6 bg-white border-t border-neutral-200/80 text-center">
                <div class="inline-flex items-center gap-2 bg-memc-amarelo/20 border border-memc-amarelo px-3.5 py-1 rounded-full mb-2.5">
                    <span class="w-2 h-2 rounded-full bg-memc-rosa animate-pulse" aria-hidden="true"></span>
                    <p class="sem-chamada text-memc-roxo-escuro m-0">${topo.chamada}</p>
                </div>

                <h1 id="sem-titulo" class="text-xl sm:text-2xl md:text-3xl font-black text-memc-roxo-escuro leading-snug max-w-4xl mx-auto mb-2.5">
                    II Seminário Meninas e Mulheres Cientistas:
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-memc-rosa via-memc-roxo-medio to-memc-azul">
                        tecendo redes em São Paulo e Minas Gerais
                    </span>
                </h1>

                <p class="sem-data text-sm sm:text-base font-bold text-neutral-700 flex items-center justify-center gap-2 flex-wrap mb-5">
                    <i class="fa-regular fa-calendar-check text-memc-rosa" aria-hidden="true"></i>
                    <span>${topo.dataLocal}</span>
                </p>

                <div class="sem-botoes">
                    <a class="sem-btn cursor-pointer" href="#programacao" onclick="irParaSecaoSeminario(event, 'programacao')">
                        <i class="fa-regular fa-calendar-days mr-2" aria-hidden="true"></i>
                        Ver programação
                    </a>
                    <a class="sem-btn cursor-pointer" href="#roda-de-conversa" onclick="irParaSecaoSeminario(event, 'roda-de-conversa')">
                        <i class="fa-solid fa-comments mr-2" aria-hidden="true"></i>
                        Roda de conversa aberta
                    </a>
                    <a class="sem-btn sem-btn--secundario"
                       href="${topo.linkMural}"
                       target="_blank" rel="noopener noreferrer">
                        <i class="fa-solid fa-table-columns mr-2" aria-hidden="true"></i>
                        Mural da Rede <span class="sem-sr">(abre em nova aba)</span>
                        <i class="fa-solid fa-arrow-up-right-from-square ml-1.5 text-xs" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 2: Sobre o seminário + Cartaz Oficial.
 * Layout compacto e equilibrado em duas colunas (somente o texto à esquerda e o cartaz proporcional à direita).
 *
 * @param {Object} sobre - Dados do bloco Sobre
 * @returns {string} HTML do Bloco 2
 */
function criarBlocoSobreHTML(sobre) {
    return `
        <section class="sem-bloco sem-sobre bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-xl border-2 border-neutral-200/90 mb-10" id="sobre" aria-labelledby="sem-sobre-titulo">
            <div class="border-b border-neutral-200 pb-3 mb-5 flex items-center gap-3">
                <span class="w-10 h-10 rounded-2xl bg-memc-rosa/15 text-memc-rosa flex items-center justify-center text-lg shadow-xs shrink-0" aria-hidden="true">
                    <i class="fa-solid fa-people-group"></i>
                </span>
                <h2 id="sem-sobre-titulo" class="text-2xl sm:text-3xl font-black text-memc-roxo-escuro m-0">${sobre.titulo}</h2>
            </div>

            <div class="sem-sobre__grid">
                <p class="m-0 text-base sm:text-lg text-neutral-700 leading-relaxed font-medium">${sobre.texto}</p>

                <!-- Cartaz Oficial do II Seminário em proporção natural (1080x1350), clicável para ampliar -->
                <div class="w-full">
                    <a class="sem-cartaz group" href="${sobre.cartazUrl}" target="_blank" rel="noopener noreferrer" id="link-cartaz-seminario"
                       title="Clique para abrir o cartaz em tamanho maior">
                        <img src="${sobre.cartazUrl}"
                             width="${sobre.cartazLargura}" height="${sobre.cartazAltura}"
                             loading="lazy"
                             alt="${sobre.cartazAlt}"
                             class="shadow-lg border border-neutral-200/90 group-hover:shadow-xl transition-shadow">
                    </a>
                </div>
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 3: Programação (em colunas responsivas por dia + botão PDF + destaque reforçado de Local).
 *
 * @param {Object} prog - Dados do bloco de Programação
 * @returns {string} HTML do Bloco 3
 */
function criarBlocoProgramacaoHTML(prog) {
    const colunasDiasHTML = prog.dias.map(dia => {
        const itensHTML = dia.itens.map(item => {
            const linkInternoHTML = item.linkAncora
                ? ` — <a href="${item.linkAncora}" onclick="irParaSecaoSeminario(event, '${item.linkAncora.replace('#', '')}')" class="text-memc-rosa font-bold underline hover:text-memc-roxo-medio transition-colors">${item.linkTexto || 'saiba mais'}</a>`
                : '';

            const textoAtividadeHTML = item.destaque
                ? `<strong class="text-memc-roxo-escuro">${item.atividade}</strong>${linkInternoHTML}`
                : `<span class="font-semibold text-neutral-800">${item.atividade}</span>${linkInternoHTML}`;

            const detalhesHTML = Array.isArray(item.detalhes) && item.detalhes.length > 0
                ? item.detalhes.map(linha => `<div class="mt-1 font-semibold text-neutral-700">${linha}</div>`).join('')
                : '';

            return `
                <li>
                    <span class="sem-hora text-memc-roxo-medio">${item.hora}</span>
                    <div class="text-sm sm:text-base text-neutral-700 leading-relaxed">
                        <div>${textoAtividadeHTML}</div>
                        ${detalhesHTML}
                    </div>
                </li>
            `;
        }).join('');

        return `
            <div class="sem-prog__dia border-2 border-neutral-200/80">
                <div class="border-b border-neutral-200 pb-3 mb-3">
                    <h3 class="text-lg sm:text-xl font-black text-memc-roxo-escuro m-0 flex items-center gap-2">
                        <i class="fa-regular fa-calendar-check text-memc-rosa" aria-hidden="true"></i>
                        <span>${dia.titulo}</span>
                    </h3>
                    ${dia.subtitulo ? `<p class="text-xs sm:text-sm text-neutral-500 font-semibold mt-1 mb-0">${dia.subtitulo}</p>` : ''}
                </div>
                <ul class="sem-prog__lista">
                    ${itensHTML}
                </ul>
            </div>
        `;
    }).join('');

    return `
        <section class="sem-bloco sem-programacao bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 border-neutral-200/90 mb-10" id="programacao" aria-labelledby="sem-prog-titulo">
            <div class="border-b border-neutral-200 pb-4 mb-6 flex items-center gap-3">
                <span class="w-10 h-10 rounded-2xl bg-memc-roxo-medio/15 text-memc-roxo-medio flex items-center justify-center text-lg shadow-xs shrink-0" aria-hidden="true">
                    <i class="fa-regular fa-calendar-days"></i>
                </span>
                <h2 id="sem-prog-titulo" class="text-2xl sm:text-3xl font-black text-memc-roxo-escuro m-0">${prog.titulo}</h2>
            </div>

            <div class="sem-prog__grid">
                ${colunasDiasHTML}
            </div>

            <p class="sem-download">
                <a class="sem-btn sem-btn--secundario"
                   href="${prog.pdfUrl}"
                   target="_blank" rel="noopener noreferrer" download>
                    <i class="fa-solid fa-file-pdf mr-2 text-memc-rosa" aria-hidden="true"></i>
                    ${prog.pdfRotulo} <span class="sem-sr">(abre em nova aba)</span>
                </a>
            </p>

            <!-- Destaque reforçado para o Local do evento -->
            <div class="sem-local-destaque shadow-md">
                <div class="w-11 h-11 rounded-2xl bg-memc-amarelo text-memc-roxo-escuro flex items-center justify-center text-lg shrink-0 shadow-xs" aria-hidden="true">
                    <i class="fa-solid fa-location-dot"></i>
                </div>
                <div>
                    <span class="block text-xs font-extrabold uppercase tracking-wider text-memc-rosa mb-0.5">Local do Evento</span>
                    <p class="m-0 text-base sm:text-lg font-extrabold text-memc-roxo-escuro leading-snug">
                        ${prog.localDestaque}
                    </p>
                </div>
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 4: Roda de conversa aberta à comunidade.
 * Fotos das convidadas são círculos perfeitos (1:1, border-radius: 50%, object-fit: cover).
 *
 * @param {Object} roda - Dados do bloco Roda de Conversa
 * @returns {string} HTML do Bloco 4
 */
function criarBlocoRodaConversaHTML(roda) {
    const convidadasHTML = roda.convidadas.map(convidada => `
        <article class="sem-convidada bg-slate-50/90 p-6 sm:p-7 rounded-3xl border-2 border-neutral-200/80 hover:border-memc-amarelo transition-all shadow-sm flex flex-col items-center">
            <div class="relative w-[180px] h-[180px] mx-auto mb-4 shrink-0">
                <img class="sem-convidada__foto"
                     src="${convidada.foto}"
                     width="600" height="600" loading="lazy"
                     alt="${convidada.alt}"
                     onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                <div class="hidden w-[180px] h-[180px] rounded-full bg-gradient-to-br from-memc-roxo-medio to-memc-rosa text-white flex items-center justify-center font-black text-4xl border-4 border-memc-amarelo shadow-md select-none" aria-hidden="true">
                    <span>${convidada.iniciais}</span>
                </div>
            </div>
            <h3 class="text-xl font-black text-memc-roxo-escuro mb-3">${convidada.nome}</h3>
            <p class="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium m-0">${convidada.bio}</p>
        </article>
    `).join('');

    return `
        <section class="sem-bloco sem-roda bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 border-memc-amarelo/70 mb-10" id="roda-de-conversa" aria-labelledby="sem-roda-titulo">
            <span class="sem-selo">
                <i class="fa-solid fa-door-open mr-1.5" aria-hidden="true"></i>
                ${roda.selo}
            </span>

            <h2 id="sem-roda-titulo" class="text-2xl sm:text-3xl lg:text-4xl font-black text-memc-roxo-escuro mb-3">${roda.titulo}</h2>

            <p class="sem-roda__info text-base sm:text-lg text-neutral-800 mb-2">
                <i class="fa-regular fa-clock text-memc-rosa mr-1.5" aria-hidden="true"></i>
                ${roda.info}
            </p>
            <p class="sem-roda__destaque mb-4">${roda.destaque}</p>

            <p class="text-base sm:text-lg text-neutral-700 leading-relaxed font-medium max-w-4xl">${roda.apresentacao}</p>

            <div class="sem-convidadas">
                ${convidadasHTML}
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 5: Mural da Rede com o Padlet incorporado ao vivo (iframe responsivo),
 * sem banner substituto.
 *
 * @param {Object} mural - Dados do bloco Mural da Rede
 * @returns {string} HTML do Bloco 5
 */
function criarBlocoMuralHTML(mural) {
    const embedPadletUrl = extrairUrlEmbedPadlet(mural.urlPadlet);

    return `
        <section class="sem-bloco sem-mural bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 border-neutral-200/90 mb-10" id="mural" aria-labelledby="sem-mural-titulo">
            <div class="border-b border-neutral-200 pb-4 mb-6 flex items-center gap-3">
                <span class="w-10 h-10 rounded-2xl bg-memc-azul/15 text-memc-azul flex items-center justify-center text-lg shadow-xs shrink-0" aria-hidden="true">
                    <i class="fa-solid fa-table-columns"></i>
                </span>
                <h2 id="sem-mural-titulo" class="text-2xl sm:text-3xl font-black text-memc-roxo-escuro m-0">${mural.titulo}</h2>
            </div>

            <p class="text-base sm:text-lg text-neutral-700 leading-relaxed font-medium mb-6">${mural.texto}</p>

            <!-- Padlet incorporado diretamente em contêiner responsivo consistente com o mapa da página inicial -->
            <div class="sem-embed sem-embed--mural border-2 border-memc-roxo-medio/40 ring-4 ring-memc-roxo-medio/15 shadow-2xl mb-6">
                <iframe src="${embedPadletUrl}"
                        title="Mural da Rede Meninas e Mulheres Cientistas no Padlet"
                        loading="lazy"
                        allow="camera;microphone;geolocation;display-capture;clipboard-write"
                        allowfullscreen></iframe>
            </div>

            <div class="text-center">
                <a class="sem-btn"
                   href="${mural.urlPadlet}"
                   target="_blank" rel="noopener noreferrer">
                    <i class="fa-solid fa-up-right-from-square mr-2" aria-hidden="true"></i>
                    Abrir o mural em tela cheia <span class="sem-sr">(abre em nova aba)</span>
                </a>
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 6: Local e como chegar.
 * Layout compacto lado a lado no desktop (informações + botão à esquerda e mapa à direita)
 * para caber integralmente dentro de uma única tela sem cortes.
 *
 * @param {Object} local - Dados do bloco Local e como chegar
 * @returns {string} HTML do Bloco 6
 */
function criarBlocoLocalHTML(local) {
    return `
        <section class="sem-bloco sem-local bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-xl border-2 border-neutral-200/90 mb-10" id="local" aria-labelledby="sem-local-titulo">
            <div class="border-b border-neutral-200 pb-3 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div class="flex items-center gap-3">
                    <span class="w-10 h-10 rounded-2xl bg-memc-verde/15 text-memc-verde flex items-center justify-center text-lg shadow-xs shrink-0" aria-hidden="true">
                        <i class="fa-solid fa-map-location-dot"></i>
                    </span>
                    <h2 id="sem-local-titulo" class="text-2xl sm:text-3xl font-black text-memc-roxo-escuro m-0">${local.titulo}</h2>
                </div>
                <p class="text-sm sm:text-base text-neutral-600 font-semibold m-0">${local.chamada}</p>
            </div>

            <div class="sem-local__grid">
                <!-- Coluna de dados do local + ação externa -->
                <div class="flex flex-col justify-between gap-4">
                    <dl class="sem-local__dados bg-slate-50 p-5 rounded-2xl border border-neutral-200/90 m-0 flex-1 flex flex-col justify-center">
                        <dt class="text-xs font-extrabold uppercase tracking-wider text-memc-roxo-medio">Local</dt>
                        <dd class="text-base sm:text-lg font-extrabold text-memc-roxo-escuro mb-4 leading-snug">${local.nomeLocal}</dd>
                        <dt class="text-xs font-extrabold uppercase tracking-wider text-memc-roxo-medio">Endereço e Referência no Campus</dt>
                        <dd class="text-sm sm:text-base text-neutral-700 font-medium leading-relaxed m-0">${local.endereco}</dd>
                    </dl>

                    <a class="sem-btn sem-btn--secundario w-full"
                       href="${local.mapaLinkExterno}"
                       target="_blank" rel="noopener noreferrer">
                        <i class="fa-solid fa-location-arrow mr-2" aria-hidden="true"></i>
                        Abrir no Google Maps <span class="sem-sr">(abre em nova aba)</span>
                    </a>
                </div>

                <!-- Coluna do mapa interativo com altura controlada para caber inteiro na tela -->
                <div class="sem-embed sem-embed--mapa border-2 border-memc-roxo-medio/40 ring-4 ring-memc-roxo-medio/15 shadow-xl m-0">
                    <iframe src="${local.mapaEmbedUrl}"
                            title="Mapa com a localização do NAP-CECH na UFSCar, São Carlos"
                            loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                </div>
            </div>
        </section>
    `;
}

/**
 * Gera a marcação HTML do Bloco 7: Informações para participantes (Inscrições Softaliza, destaque da roda de conversa e contato).
 *
 * @param {Object} part - Dados do bloco Informações para participantes
 * @returns {string} HTML do Bloco 7
 */
function criarBlocoParticipantesHTML(part) {
    return `
        <section class="sem-bloco sem-info bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 border-neutral-200/90" id="participantes" aria-labelledby="sem-info-titulo">
            <div class="border-b border-neutral-200 pb-4 mb-6 flex items-center gap-3">
                <span class="w-10 h-10 rounded-2xl bg-memc-rosa/15 text-memc-rosa flex items-center justify-center text-lg shadow-xs shrink-0" aria-hidden="true">
                    <i class="fa-solid fa-user-check"></i>
                </span>
                <h2 id="sem-info-titulo" class="text-2xl sm:text-3xl font-black text-memc-roxo-escuro m-0">${part.titulo}</h2>
            </div>

            <div class="space-y-5">
                <p class="text-base sm:text-lg text-neutral-700 font-medium">
                    <strong class="text-memc-roxo-escuro">Inscrições:</strong> ${part.inscricoesTexto}
                </p>

                <div>
                    <a class="sem-btn"
                       href="${part.inscricoesUrl}"
                       target="_blank" rel="noopener noreferrer">
                        <i class="fa-solid fa-ticket mr-2" aria-hidden="true"></i>
                        Fazer inscrição <span class="sem-sr">(abre em nova aba)</span>
                        <i class="fa-solid fa-arrow-up-right-from-square ml-2 text-xs" aria-hidden="true"></i>
                    </a>
                </div>

                <p class="sem-faixa-destaque shadow-xs">${part.faixaDestaque}</p>

                <p class="text-base sm:text-lg text-neutral-700 font-medium pt-2">
                    <strong class="text-memc-roxo-escuro"><i class="fa-regular fa-envelope text-memc-rosa mr-1.5" aria-hidden="true"></i>Contato:</strong>
                    <a href="mailto:${part.emailContato}" class="text-memc-roxo-medio font-bold underline hover:text-memc-rosa transition-colors">${part.emailContato}</a>
                </p>
            </div>
        </section>
    `;
}

/**
 * Renderiza todos os 7 blocos do II Seminário dentro do container `#seminario-2026-root`.
 */
function renderizarSeminario() {
    const container = document.getElementById('seminario-2026-root');
    if (!container) return;

    container.innerHTML = [
        criarBlocoTopoHTML(SEMINARIO_CONFIG.topo),
        criarBlocoSobreHTML(SEMINARIO_CONFIG.sobre),
        criarBlocoProgramacaoHTML(SEMINARIO_CONFIG.programacao),
        criarBlocoRodaConversaHTML(SEMINARIO_CONFIG.rodaConversa),
        criarBlocoMuralHTML(SEMINARIO_CONFIG.mural),
        criarBlocoLocalHTML(SEMINARIO_CONFIG.local),
        criarBlocoParticipantesHTML(SEMINARIO_CONFIG.participantes)
    ].join('');
}

// Inicialização automática no carregamento do DOM
document.addEventListener('DOMContentLoaded', renderizarSeminario);
