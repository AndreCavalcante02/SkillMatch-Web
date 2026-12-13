export class Vaga {
    constructor(id, empresa, cargo, descricao, habilidades) {
        this.id = id;
        this.empresa = empresa;
        this.cargo = cargo;
        this.descricao = descricao;
        this.habilidades = habilidades;
    }

    apresentar() {
        return `${this.cargo} na empresa ${this.empresa}`;
    }
}

export class VagaFrontEnd extends Vaga {
    constructor(id, empresa, cargo, descricao, habilidades, frameworkPrincipal) {
        super(id, empresa, cargo, descricao, habilidades);

        this.frameworkPrincipal = frameworkPrincipal;
    }

    apresentar() {
        return `${this.cargo} na empresa ${this.empresa}. Framework principal: ${this.frameworkPrincipal}`;
    }
}

// Identifica as habilidades encontradas e faltantes.
export function identificarHabilidades(candidato, vaga) {

    const encontradas = vaga.habilidades.filter(habilidade =>
        candidato.habilidades.find(item =>
            item.trim().toLowerCase() === habilidade.trim().toLowerCase()
        ) !== undefined
    );

    const faltantes = vaga.habilidades.filter(habilidade =>
        candidato.habilidades.find(item =>
            item.trim().toLowerCase() === habilidade.trim().toLowerCase()
        ) === undefined
    );

    return {
        encontradas,
        faltantes
    };
}

// Calcula o percentual de compatibilidade entre candidato e vaga.
export function calcularCompatibilidade(candidato, vaga) {

    const resultado = identificarHabilidades(candidato, vaga);

    const totalHabilidades = vaga.habilidades.length;

    const percentual = totalHabilidades === 0
        ? 0
        : Math.round((resultado.encontradas.length / totalHabilidades) * 100);

    return {
        percentual,
        encontradas: resultado.encontradas,
        faltantes: resultado.faltantes
    };
}

// Classifica a compatibilidade de acordo com o percentual.
export function classificarCompatibilidade(percentual) {

    if (percentual >= 80) {
        return "Alta";
    }

    if (percentual >= 50) {
        return "Média";
    }

    return "Baixa";
}

// Identifica as habilidades mais solicitadas pelas vagas.
export function recomendarEstudos(vagas, candidato) {

    const habilidadesFaltantes = vagas.flatMap(vaga =>
        identificarHabilidades(candidato, vaga).faltantes
    );

    const frequenciaHabilidades = habilidadesFaltantes.reduce(
        (frequencia, habilidade) => {
            frequencia[habilidade] = (frequencia[habilidade] || 0) + 1;

            return frequencia;
        },
        {}
    );

    return frequenciaHabilidades;
}

// Identifica a vaga com maior percentual de compatibilidade.
export function encontrarMelhorVaga(vagas, candidato) {
    if (vagas.length === 0) {
        return null;
    }

    return vagas.reduce((melhorVaga, vagaAtual) => {
        const resultadoAtual = calcularCompatibilidade(candidato, vagaAtual);

        const resultadoMelhor = calcularCompatibilidade(
            candidato,
            melhorVaga
        );

        return resultadoAtual.percentual > resultadoMelhor.percentual
            ? vagaAtual
            : melhorVaga;
    });
}