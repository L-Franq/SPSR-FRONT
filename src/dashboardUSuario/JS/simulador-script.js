
document.addEventListener('DOMContentLoaded', function () {
    definirEncaminhamentoPorGravidade('pendente');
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

    if (!card || !selo || !estadoEl) return;

    if (foiAcionado) {
        card.classList.remove('orgao-inativo');
        card.classList.add('orgao-ativo');
        selo.textContent = 'Acionado';
        selo.classList.add('acionado');
    } else {
        card.classList.remove('orgao-ativo');
        card.classList.add('orgao-inativo');
        selo.textContent = 'Não acionado';
        selo.classList.remove('acionado');
    }

    if (estadoTexto) {
        estadoEl.textContent = estadoTexto;
    }
}

/* ==========================================================================
   4. RENDERIZAÇÃO DE OCORRÊNCIAS NA ZONA (MOVIDO DA DASHBOARD)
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
