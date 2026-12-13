import {
    Vaga,
    VagaFrontEnd
} from "./motor.js";

// Perfil inicial de demonstração do candidato.
export const candidatoInicial = {
    nome: "André",
    area: "Front-End",
    nivel: "Júnior",
    objetivo: "Conseguir uma vaga Front-End Júnior",
    habilidades: ["HTML", "CSS", "JavaScript"],
    experienciaMeses: 0
};

// Chave utilizada para identificar o perfil no localStorage.
const CHAVE_PERFIL = "skillmatch-perfil";

// Recupera o perfil salvo ou utiliza o perfil inicial.
export function carregarPerfil() {
    try {
        const perfilSalvo = localStorage.getItem(CHAVE_PERFIL);

        if (perfilSalvo === null) {
            return candidatoInicial;
        }

        return JSON.parse(perfilSalvo);

    } catch (erro) {
        console.error("Erro ao recuperar o perfil salvo:", erro);
        return candidatoInicial;
    }
}

// Salva o perfil do candidato no localStorage.
export function salvarPerfil(perfil) {
    try {
        const perfilEmTexto = JSON.stringify(perfil);

        localStorage.setItem(CHAVE_PERFIL, perfilEmTexto);

        return true;
    } catch (erro) {
        console.error("Erro ao salvar o perfil:", erro);
        return false;
    }
}

// Carrega as vagas cadastradas no arquivo JSON.
export async function carregarVagas() {
    const resposta = await fetch("./assets/data/vagas.json");

    if (!resposta.ok) {
        throw new Error("Não foi possível carregar as vagas.");
    }

    const dadosVagas = await resposta.json();

    const vagas = dadosVagas.map(dados => {
        const possuiReact = dados.habilidades.some(habilidade =>
            habilidade.trim().toLowerCase() === "react"
        );

        if (possuiReact) {
            return new VagaFrontEnd(
                dados.id,
                dados.empresa,
                dados.cargo,
                dados.descricao,
                dados.habilidades,
                "React"
            );
        }

        return new Vaga(
            dados.id,
            dados.empresa,
            dados.cargo,
            dados.descricao,
            dados.habilidades
        );
    });

    return vagas;
}


// Procura o perfil salvo pelo nome informado.
export function buscarPerfilPorNome(nome) {
    try {
        const perfilSalvo = localStorage.getItem(CHAVE_PERFIL);

        if (perfilSalvo === null) {
            return null;
        }

        const candidato = JSON.parse(perfilSalvo);

        return candidato.nome.trim().toLowerCase() === nome.trim().toLowerCase()
            ? candidato
            : null;

    } catch (erro) {
        console.error("Erro ao buscar o perfil:", erro);
        return null;
    }
}
