---
title: Sobre o projeto
description: O contexto académico, as fases, as tecnologias e a equipa da Gestão do Casino.
hide_table_of_contents: true
---

# Sobre o projeto

A **Gestão do Casino** foi desenvolvida no âmbito da unidade curricular **Ambientes de Desenvolvimento Colaborativo**, do [Instituto Superior de Engenharia](https://ise.ualg.pt) da Universidade do Algarve, no ano letivo 2026/2027.

O objetivo foi construir, em equipa, uma aplicação de consola em Python com operações CRUD, aplicando práticas de desenvolvimento colaborativo: gestão ágil, controlo de versões e documentação.

## Fases

| Fase | Entrega | Resultado |
| :-- | :-: | :-- |
| TP1: Gestão do projeto | 18/10/2026 | *Product backlog* com *user stories*, segundo Agile/Scrum |
| TP2: Aplicação | 22/11/2026 | Aplicação em Python, documentada e versionada com Git |
| TP3: Site | 20/12/2026 | Este site, construído com Docusaurus |

## Tecnologias

| Área | Tecnologia |
| :-- | :-- |
| Linguagem | Python 3, apenas com a biblioteca padrão |
| Base de dados | SQLite |
| Controlo de versões | Git e GitHub |
| Site | Docusaurus, React e Markdown/MDX |

## Forma de trabalho

O código da aplicação e deste site é desenvolvido com o fluxo **Git Flow**:

- `main`: versão publicada, que recebe um *merge* de `develop` em cada nova versão;
- `develop`: integração do trabalho em curso;
- `feature/*`: uma funcionalidade por ramo, integrada em `develop` através de *merge*;
- `fix/*`: correção de erros, integrada em `develop` da mesma forma.

As mensagens de *commit* seguem a convenção *Conventional Commits* (`feat:`, `docs:`, `style:`, `fix:`…).

## Equipa

- **João Azul**
- **Martim Aquino**
- **Rafael Rodrigues**
- **Vinicius Rodrigues**

Docentes: Pedro Guerreiro e Pedro Santos.
