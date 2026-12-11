
let eventosCronologicos = [];

document.addEventListener('DOMContentLoaded', function () {
    definirEncaminhamentoPorGravidade('pendente');
    renderizarEventosCronologicos();
});

/* ==========================================================================
   1. ATUALIZAÇÃO DO CARTÃO DE ALERTA 
   ========================================================================== */
function atualizarCartaoAlerta(alerta) {
    if (!alerta) return;

    const origemEl = document.getElementById('alerta-origem');
    const gravidadeEl = document.getElementById('alerta-gravidade');
    const tituloEl = document.getElementById('alerta-titulo');
    const localEl = document.getElementById('alerta-local');
    const criterioEl = document.getElementById('alerta-criterio');
    const horaEl = document.getElementById('alerta-hora');

    if (origemEl && alerta.origem) {
        origemEl.innerHTML = `<i class="fa-solid fa-tower-broadcast"></i> ${alerta.origem}`;
    }

    if (tituloEl && alerta.titulo) {
        tituloEl.textContent = alerta.titulo;
    }

    if (localEl && alerta.local) {
        localEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${alerta.local}`;
    }

    if (criterioEl && alerta.criterio) {
        criterioEl.textContent = alerta.criterio;
    }

    if (horaEl && alerta.hora) {
        horaEl.textContent = alerta.hora;
    }

    if (gravidadeEl && alerta.gravidade) {
        gravidadeEl.textContent = alerta.gravidade;
        gravidadeEl.classList.remove('gravidade-alta', 'gravidade-media', 'gravidade-baixa');

        const nivel = String(alerta.gravidade).toLowerCase();
        if (nivel.includes('alta') || nivel.includes('grave') || nivel.includes('sos')) {
            gravidadeEl.classList.add('gravidade-alta');
        } else if (nivel.includes('média') || nivel.includes('media') || nivel.includes('moderada')) {
            gravidadeEl.classList.add('gravidade-media');
        } else {
            gravidadeEl.classList.add('gravidade-baixa');
        }
    }

    registarEventoCronologico(`Alerta recebido: ${alerta.titulo || 'Ocorrência'}`, alerta.hora);
}

/* ==========================================================================
   2. ENCAMINHAMENTO POR NÍVEL / GRAVIDADE
   ========================================================================== */
function definirEncaminhamentoPorGravidade(nivelGravidade) {
    const nivel = String(nivelGravidade || '').toLowerCase();

    const acionamento = {
        pna: false,
        spcb: false,
        inema: false
    };

    if (nivel === 'baixa' || nivel === 'leve') {
        acionamento.pna = true;
    } else if (nivel === 'media' || nivel === 'média' || nivel === 'moderada') {
        acionamento.pna = true;
        acionamento.spcb = true;
    } else if (nivel === 'alta' || nivel === 'grave' || nivel === 'sos') {
        acionamento.pna = true;
        acionamento.spcb = true;
        acionamento.inema = true;
    }

    atualizarEstadoOrgao('pna', acionamento.pna, acionamento.pna ? 'Aguardando confirmação' : 'Em espera');
    atualizarEstadoOrgao('spcb', acionamento.spcb, acionamento.spcb ? 'Aguardando confirmação' : 'Em espera');
    atualizarEstadoOrgao('inema', acionamento.inema, acionamento.inema ? 'Aguardando confirmação' : 'Em espera');
}

/* ==========================================================================
   3. ATUALIZAÇÃO VISUAL INDIVIDUAL DE CADA ÓRGÃO 
   ========================================================================== */
function atualizarEstadoOrgao(orgaoId, foiAcionado, estadoTexto) {
    const card = document.getElementById(`card-${orgaoId}`);
    const selo = document.getElementById(`acionamento-${orgaoId}`);
    const estadoEl = document.getElementById(`estado-${orgaoId}`);
    const etapasContainer = document.getElementById(`etapas-${orgaoId}`);

    if (!card || !selo || !estadoEl) return;

    const jaEstavaAtivo = card.classList.contains('orgao-ativo');

    if (foiAcionado) {
        card.classList.remove('orgao-inativo');
        card.classList.add('orgao-ativo');
        selo.textContent = 'Acionado';
        selo.classList.add('acionado');

        // Aplica o pulso visual quando o órgão passa a ativo
        if (!jaEstavaAtivo) {
            card.classList.remove('pulso-acionamento');
            void card.offsetWidth; // Reinicia a animação no navegador
            card.classList.add('pulso-acionamento');
            registarEventoCronologico(`${orgaoId.toUpperCase()} acionado para o alerta`);
        }
    } else {
        card.classList.remove('orgao-ativo', 'pulso-acionamento');
        card.classList.add('orgao-inativo');
        selo.textContent = 'Não acionado';
        selo.classList.remove('acionado');
    }

    if (estadoTexto) {
        estadoEl.textContent = estadoTexto;
        atualizarEtapasVisuais(etapasContainer, foiAcionado, estadoTexto);
    }
}

function atualizarEtapasVisuais(container, foiAcionado, estadoTexto) {
    if (!container) return;

    const itens = container.querySelectorAll('.etapa-item');
    const estadoNormalizado = String(estadoTexto).toLowerCase();

    let indiceAtual = 1; // 1 = Em espera
    if (foiAcionado) {
        indiceAtual = 2; // 2 = Aguardando confirmação
        if (estadoNormalizado.includes('desloca')) {
            indiceAtual = 3; // 3 = Em deslocação
        } else if (estadoNormalizado.includes('atendid')) {
            indiceAtual = 4; // 4 = Atendido
        }
    }

    itens.forEach((item, index) => {
        const passo = index + 1;
        item.classList.remove('etapa-concluida', 'etapa-atual');

        if (passo < indiceAtual) {
            item.classList.add('etapa-concluida');
        } else if (passo === indiceAtual) {
            item.classList.add('etapa-atual');
        }
    });
}

/* ==========================================================================
   4. REGISTO CRONOLÓGICO DE EVENTOS
   ========================================================================== */
function registarEventoCronologico(descricao, horaCustomizada) {
    if (!descricao) return;

    const agora = new Date();
    const horaFormatada = horaCustomizada || agora.toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit'
    });

    eventosCronologicos.unshift({
        descricao: descricao,
        hora: horaFormatada
    });

    renderizarEventosCronologicos();
}

function renderizarEventosCronologicos() {
    const listaEl = document.getElementById('linha-tempo-eventos');
    const contadorEl = document.getElementById('contador-eventos');

    if (!listaEl || !contadorEl) return;

    contadorEl.textContent = String(eventosCronologicos.length);

    if (eventosCronologicos.length === 0) {
        listaEl.innerHTML = `<li class="mensagem-vazia">Nenhum evento registado na simulação ainda.</li>`;
        return;
    }

    listaEl.innerHTML = eventosCronologicos.map(evento => `
        <li class="evento-item">
            <span class="evento-descricao">${evento.descricao}</span>
            <span class="evento-hora">${evento.hora}</span>
        </li>
    `).join('');
}

/* ==========================================================================
   4. RENDERIZAÇÃO DE OCORRÊNCIAS NA ZONA 
   ========================================================================== */
function renderizarOcorrenciasZona(listaDeOcorrencias) {
    const container = document.getElementById('lista-ocorrencias-zona');
    const contador = document.getElementById('contador-ocorrencias-zona');

    if (!container || !contador) return;

    if (!Array.isArray(listaDeOcorrencias) || listaDeOcorrencias.length === 0) {
        contador.textContent = '0';
        container.innerHTML = `<p class="mensagem-vazia">Nenhuma ocorrência registada nesta zona.</p>`;
        return;
    }

    contador.textContent = String(listaDeOcorrencias.length);

    container.innerHTML = listaDeOcorrencias.map(item => `
        <div class="item-ocorrencia">
            <div class="item-ocorrencia-info">
                <i class="fa-solid fa-triangle-exclamation icone-sky"></i>
                <div>
                    <h3 class="item-ocorrencia-titulo">${item.tipo || 'Ocorrência'}</h3>
                    <p class="item-ocorrencia-local">${item.local || 'Localização não informada'}</p>
                </div>
            </div>
            <span class="badge-ocorrencia">${item.status || 'Ativo'}</span>
        </div>
    `).join('');
}
