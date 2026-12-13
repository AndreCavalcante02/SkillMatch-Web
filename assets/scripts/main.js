import {
    recomendarEstudos,
    encontrarMelhorVaga
} from "./motor.js";

import {
    carregarVagas,
    carregarPerfil,
    buscarPerfilPorNome,
    salvarPerfil
} from "./dados.js";

import {
    exibirStatus,
    renderizarVagas,
    renderizarRecomendacoes,
    renderizarMelhorVaga,
    preencherFormularioPerfil,
    obterDadosFormulario,
    renderizarPerfil
} from "./ui.js";

// Configura o formulário para salvar e atualizar o perfil.
function configurarFormulario(vagas, candidatoInicial) {
    let candidatoAtual = candidatoInicial;

    const formulario = document.getElementById("form-perfil");

    const campoNome = document.getElementById("nome");


    // Procura um perfil salvo enquanto o nome é digitado.
    campoNome.addEventListener("change", () => {
        const perfilEncontrado = buscarPerfilPorNome(campoNome.value.trim());

        if (perfilEncontrado) {
            candidatoAtual = perfilEncontrado;

            preencherFormularioPerfil(perfilEncontrado);

            renderizarPerfil(perfilEncontrado);

        } else {
            const perfilVazio = {
                nome: campoNome.value,
                area: "",
                nivel: "",
                objetivo: "",
                habilidades: [],
                experienciaMeses: 0
            };

            candidatoAtual = perfilVazio;

            preencherFormularioPerfil(perfilVazio);

            renderizarPerfil(perfilVazio);
        }
    });


    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const novoCandidato = obterDadosFormulario();

        const salvou = salvarPerfil(novoCandidato);

        if (!salvou) {
            console.error("Não foi possível salvar o perfil.");
            return;
        }

        candidatoAtual = novoCandidato;

        renderizarPerfil(candidatoAtual);

        renderizarVagas(vagas, candidatoAtual);

        const melhorVaga = encontrarMelhorVaga(vagas, candidatoAtual);

        renderizarMelhorVaga(melhorVaga, candidatoAtual);

        const recomendacoes = recomendarEstudos(vagas, candidatoAtual);

        renderizarRecomendacoes(recomendacoes);

        console.log("Perfil atualizado:", candidatoAtual);
    });
}

// Inicializa a aplicação e carrega as vagas.
async function iniciarAplicacao() {
    try {
        exibirStatus("Carregando vagas...");

        const vagas = await carregarVagas();
        if (vagas.length === 0) {
            exibirStatus("Nenhuma vaga encontrada.");
            return;
        }

        const candidato = carregarPerfil();

        preencherFormularioPerfil(candidato);

        renderizarPerfil(candidato);

        configurarFormulario(vagas, candidato);

        renderizarVagas(vagas, candidato);

        const melhorVaga = encontrarMelhorVaga(vagas, candidato);

        renderizarMelhorVaga(melhorVaga, candidato);
        
        exibirStatus("");

        console.log("Vagas carregadas com sucesso:", vagas);

        const recomendacoes = recomendarEstudos(vagas, candidato);

        renderizarRecomendacoes(recomendacoes);

    } catch (erro) {
        console.error("Erro ao iniciar a aplicação:", erro);

        exibirStatus("Não foi possível carregar as vagas. Tente novamente.");
    }
}

// Executa a aplicação.
iniciarAplicacao();
