---
slug: do-jogo-ao-relatorio
title: Do jogo ao relatório financeiro
description: Um exemplo completo, passo a passo, de como cada operação chega ao relatório financeiro do casino.
authors: [martim]
tags: [financas, funcionalidades]
---

Como é que um depósito, umas fichas e uma mão de Blackjack se transformam no resultado do casino? Seguimos um exemplo do início ao fim.

{/* truncate */}

## O cenário

O João Costa chega ao casino e faz o seguinte:

| Passo | Operação | Saldo do João |
| :-: | :-- | --: |
| 1 | Deposita 500 € | 500 € |
| 2 | Compra 200 € em fichas | 300 € |
| 3 | Aposta 50 € no Blackjack e ganha 100 € | 300 € |
| 4 | Aposta 100 € e perde | 300 € |

As apostas não mexem no saldo: são registadas na **sessão de jogo**, com o total apostado e o total ganho de cada jogador.

## O fecho da sessão

Quando o croupier fecha a sessão, a aplicação faz as contas da mesa:

```text
  Session 1 closed.
  Total bet       : 150.00 EUR
  Paid to players : 100.00 EUR
  House result    : 50.00 EUR
```

O **resultado da casa** é simplesmente *total apostado − total pago*: 150 € − 100 € = **50 €**.

## O relatório

No fim do mês, o *Financial report* junta os movimentos de caixa, o jogo e as despesas:

```text {4,11}
  GAMING
  Total bets                            150.00 EUR
  Paid to players                       100.00 EUR
  Gaming revenue                         50.00 EUR

  EXPENSES
  (no expenses in this period)
  Total expenses                          0.00 EUR

  ------------------------------------------------
  NET RESULT                             50.00 EUR
```

Sem despesas neste período, o resultado líquido é igual à receita de jogo. Com despesas registadas (salários, manutenção, marketing…), estas são subtraídas automaticamente.

:::tip
O relatório pode ser guardado na pasta `reports/` para ser consultado ou impresso mais tarde.
:::

Mais detalhes em [Finanças e relatórios](/docs/modulos/financas-e-relatorios).
