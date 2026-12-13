# SkillMatch-Web

## Sobre o projeto

O **SkillMatch-Web** é uma aplicação web desenvolvida como projeto avaliativo do curso Front-End React – Turma 05.

O objetivo é analisar a compatibilidade entre as habilidades de um candidato e os requisitos de vagas de emprego, apresentando oportunidades compatíveis e recomendações de estudo.

## Funcionalidades

- Cadastro e edição do perfil do candidato.
- Armazenamento dos dados do perfil no `localStorage`.
- Recuperação automática do perfil salvo.
- Carregamento de vagas a partir de um arquivo JSON utilizando `fetch`.
- Cálculo do percentual de compatibilidade entre candidato e vagas.
- Identificação das habilidades encontradas e faltantes.
- Classificação da compatibilidade:
  - **Alta:** 80% a 100%.
  - **Média:** 50% a 79%.
  - **Baixa:** 0% a 49%.
- Identificação da melhor oportunidade para o candidato.
- Recomendações de habilidades para desenvolver.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- JavaScript ES Modules
- Fetch API
- LocalStorage
- JSON

## Estrutura do projeto

```text
SkillMatch-Web/
│
├── assets/
│   ├── data/
│   │   └── vagas.json
│   │
│   ├── img/
│   │   └── logo.svg
│   │
│   ├── scripts/
│   │   ├── dados.js
│   │   ├── main.js
│   │   ├── motor.js
│   │   └── ui.js
│   │
│   └── styles/
│       └── index.style.css
│
├── index.html
└── README.md
```

## Como executar o projeto

1. Clone o repositório:

   ```bash
   git clone https://github.com/AndreCavalcante02/SkillMatch-Web.git
   ```

2. Abra a pasta do projeto no Visual Studio Code.

3. Instale ou habilite a extensão **Live Server**, caso ainda não esteja disponível.

4. Abra o arquivo `index.html`.

5. Clique em **Open with Live Server**.

A aplicação deve ser executada pelo servidor local, pois utiliza módulos JavaScript e a Fetch API para carregar os dados das vagas.

## Organização dos arquivos JavaScript

- **main.js:** inicialização da aplicação e integração dos módulos.
- **motor.js:** regras de negócio, cálculo de compatibilidade, classificação e recomendações.
- **dados.js:** carregamento das vagas e gerenciamento dos dados do candidato no LocalStorage.
- **ui.js:** manipulação do DOM e apresentação das informações na interface.

## Armazenamento de dados

O perfil do candidato é armazenado no `localStorage` do navegador.

No primeiro acesso, a aplicação utiliza um perfil de demonstração. Quando o candidato salva alterações, os dados são armazenados e recuperados automaticamente nos próximos acessos.

As vagas são disponibilizadas pelo arquivo `assets/data/vagas.json`.

## Autor

Projeto acadêmico desenvolvido como parte do curso Front-End React – Turma 05.