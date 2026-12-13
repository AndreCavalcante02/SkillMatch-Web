import {
    calcularCompatibilidade,
    classificarCompatibilidade
} from "./motor.js";

// Exibe uma mensagem de status na seção de vagas.
export function exibirStatus(mensagem) {
    const elementoStatus = document.getElementById("status-vagas");

    elementoStatus.textContent = mensagem;
}

// Renderiza os cartões das vagas na interface.
export function renderizarVagas(vagas, candidato) {
    const listaVagas = document.getElementById("lista-vagas");
    listaVagas.innerHTML = "";
    vagas.forEach(vaga => {
        const cartao = document.createElement("article");

        const resultado = calcularCompatibilidade(candidato, vaga);

        const classificacao = classificarCompatibilidade(resultado.percentual);
        const titulo = document.createElement("h3");
        titulo.textContent = vaga.empresa;

        const cargo = document.createElement("p");
        cargo.textContent = vaga.cargo;

        const descricao = document.createElement("p");

        const compatibilidade = document.createElement("p");

        compatibilidade.textContent = `Compatibilidade: ${resultado.percentual}%`;
        descricao.textContent = vaga.descricao;

        const nivelCompatibilidade = document.createElement("p");

        nivelCompatibilidade.textContent = `Classificação: ${classificacao}`;

        const habilidadesEncontradas = document.createElement("p");

        habilidadesEncontradas.textContent =
            `Habilidades encontradas: ${resultado.encontradas.join(", ")}`;

        const habilidadesFaltantes = document.createElement("p");

        habilidadesFaltantes.textContent = resultado.faltantes.length > 0
            ? `Habilidades faltantes: ${resultado.faltantes.join(", ")}`
            : "Habilidades faltantes: Nenhuma";

        cartao.appendChild(titulo);
        cartao.appendChild(cargo);
        cartao.appendChild(descricao);
        cartao.appendChild(compatibilidade);
        cartao.appendChild(nivelCompatibilidade);
        cartao.appendChild(habilidadesEncontradas);
        cartao.appendChild(habilidadesFaltantes);
        listaVagas.appendChild(cartao);
    });

}

// Exibe as recomendações de estudo na página.
export function renderizarRecomendacoes(recomendacoes) {
    const listaRecomendacoes = document.getElementById("lista-recomendacoes");

    listaRecomendacoes.innerHTML = "";

    Object.entries(recomendacoes).forEach(([habilidade, quantidade]) => {
        const item = document.createElement("p");

        item.textContent = `${habilidade}: solicitada em ${quantidade} vaga(s).`;

        listaRecomendacoes.appendChild(item);
    });
}

// Preenche o formulário com os dados do candidato.
export function preencherFormularioPerfil(candidato) {
    document.getElementById("nome").value = candidato.nome;

    document.getElementById("area").value = candidato.area;

    document.getElementById("nivel").value = candidato.nivel;

    document.getElementById("habilidades").value =
        candidato.habilidades.join(", ");

    document.getElementById("experiencia").value =
        candidato.experienciaMeses;

    document.getElementById("objetivo").value = candidato.objetivo;
}

// Captura os dados preenchidos no formulário.
export function obterDadosFormulario() {
    const candidato = {
        nome: document.getElementById("nome").value.trim(),

        area: document.getElementById("area").value.trim(),

        nivel: document.getElementById("nivel").value,

        habilidades: document.getElementById("habilidades").value
            .split(",")
            .map(habilidade => habilidade.trim())
            .filter(habilidade => habilidade !== ""),

        experienciaMeses: Number(
            document.getElementById("experiencia").value
        ),

        objetivo: document.getElementById("objetivo").value.trim()
    };

    return candidato;
}

// Exibe os dados do candidato na área de perfil.
export function renderizarPerfil(candidato) {
    const areaPerfil = document.getElementById("dados-candidato");

    areaPerfil.innerHTML = "";

    const nome = document.createElement("h3");
    nome.textContent = candidato.nome;

    const area = document.createElement("p");
    area.textContent = `Área profissional: ${candidato.area}`;

    const nivel = document.createElement("p");
    nivel.textContent = `Nível: ${candidato.nivel}`;

    const habilidades = document.createElement("p");
    habilidades.textContent =
        `Habilidades: ${candidato.habilidades.join(", ")}`;

    const experiencia = document.createElement("p");
    experiencia.textContent =
        `Experiência: ${candidato.experienciaMeses} meses`;

    const objetivo = document.createElement("p");
    objetivo.textContent = `Objetivo: ${candidato.objetivo}`;

    areaPerfil.appendChild(nome);
    areaPerfil.appendChild(area);
    areaPerfil.appendChild(nivel);
    areaPerfil.appendChild(habilidades);
    areaPerfil.appendChild(experiencia);
    areaPerfil.appendChild(objetivo);
}

// Exibe a melhor oportunidade para o candidato.
export function renderizarMelhorVaga(vaga, candidato) {
    const areaMelhorVaga = document.getElementById("dados-melhor-vaga");

    areaMelhorVaga.innerHTML = "";

    if (!vaga) {
        areaMelhorVaga.textContent = "Nenhuma vaga disponível.";
        return;
    }

    const resultado = calcularCompatibilidade(candidato, vaga);
    const classificacao = classificarCompatibilidade(resultado.percentual);

    const empresa = document.createElement("h3");
    empresa.textContent = vaga.empresa;

    const cargo = document.createElement("p");
    cargo.textContent = vaga.cargo;

    const percentual = document.createElement("p");
    percentual.textContent = `Compatibilidade: ${resultado.percentual}%`;

    const nivel = document.createElement("p");
    nivel.textContent = `Classificação: ${classificacao}`;

    const faltantes = document.createElement("p");
    faltantes.textContent = resultado.faltantes.length > 0
        ? `Habilidades para desenvolver: ${resultado.faltantes.join(", ")}`
        : "Você possui todas as habilidades exigidas!";

    areaMelhorVaga.appendChild(empresa);
    areaMelhorVaga.appendChild(cargo);
    areaMelhorVaga.appendChild(percentual);
    areaMelhorVaga.appendChild(nivel);
    areaMelhorVaga.appendChild(faltantes);
}