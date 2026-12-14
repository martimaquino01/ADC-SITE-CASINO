---
sidebar_position: 1
title: Introdução
description: O que é a aplicação Gestão do Casino e o que permite fazer.
---

# Introdução

A **Gestão do Casino** (*Casino Management System*) é uma aplicação de consola, escrita em Python, que reúne num único programa a gestão diária de um casino: funcionários, clientes, jogos, mesas, sessões de jogo e finanças.

Tudo funciona através de menus numerados, diretamente no terminal — sem janelas, sem browser e sem instalações complicadas.

## Características

- **Zero dependências** — usa apenas a biblioteca padrão do Python.
- **Base de dados SQLite**, criada automaticamente na primeira execução.
- **Controlo de acessos por função** — cada funcionário vê apenas os menus que lhe são permitidos.
- **Palavras-passe protegidas** com *hash* PBKDF2-SHA256 e *salt* aleatório.
- **Validação de todos os dados** introduzidos: NIF, email, datas, idade mínima, limites de aposta, saldos…
- **Relatórios financeiros** por período, que podem ser guardados em ficheiro de texto.

## A quem se destina

| Perfil | O que faz na aplicação |
| :-- | :-- |
| Administrador | Configura o sistema, os funcionários e as permissões |
| Gerente | Acompanha clientes, mesas e resultados financeiros |
| Funcionário | Regista clientes, depósitos e levantamentos |
| Croupier | Conduz as sessões de jogo e regista as apostas |

## Próximos passos

1. [Instale e execute](./instalacao.mdx) a aplicação.
2. Siga os [primeiros passos](./primeiros-passos.md) para preparar o casino.
