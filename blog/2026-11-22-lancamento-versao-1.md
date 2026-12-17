---
slug: lancamento-versao-1
title: Gestão do Casino 1.0 já disponível
description: A primeira versão completa da aplicação, com quatro módulos para gerir todo o casino a partir da consola.
authors: [equipa]
tags: [lancamento, funcionalidades]
image: /img/social-card.png
---

A primeira versão completa da **Gestão do Casino** está pronta: uma aplicação de consola, em Python, para gerir todo o casino — da receção dos clientes ao relatório financeiro do mês.

{/* truncate */}

![Ecrã inicial da Gestão do Casino](/img/social-card.png)

## O que traz a versão 1.0

A aplicação está organizada em quatro módulos, cada um com as operações de criar, consultar, editar e remover:

1. **[Funcionários e acessos](/docs/modulos/funcionarios)** — funcionários, funções e permissões, com login seguro.
2. **[Clientes e jogadores](/docs/modulos/clientes)** — ficha completa, estados de conta, saldo e histórico.
3. **[Jogos e mesas](/docs/modulos/jogos-e-mesas)** — jogos com limites de aposta, mesas, croupiers e sessões de jogo.
4. **[Finanças e relatórios](/docs/modulos/financas-e-relatorios)** — transações, despesas, relatórios e estatísticas.

## Porquê na consola?

Uma aplicação de consola é *rápida de abrir*, *fácil de usar só com o teclado* e corre em qualquer computador com Python — sem browser, sem servidor e sem instalar nada.

> Menos interface, mais casino.

## Experimentar

```bash
python main.py
```

Entre com o utilizador `admin` e a palavra-passe `admin123`, e siga os [primeiros passos](/docs/primeiros-passos). Não se esqueça de alterar a palavra-passe logo a seguir!
