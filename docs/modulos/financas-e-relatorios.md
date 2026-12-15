---
sidebar_position: 4
title: Finanças e relatórios
description: Transações, despesas, relatórios financeiros e estatísticas do casino.
---

# Finanças e relatórios

Opção **4. Finance and reports** do menu principal. Está dividido em três submenus: **Transactions**, **Expenses** e **Reports and statistics**.

## Transações

Todas as alterações ao saldo de um cliente são feitas através de transações:

| Tipo | Opção do menu | Efeito no saldo |
| :-- | :-- | :-: |
| `deposit` | *Register deposit* | **+** |
| `withdrawal` | *Register withdrawal* | **−** |
| `chip_purchase` | *Buy chips* — o cliente usa saldo para comprar fichas | **−** |
| `chip_exchange` | *Exchange chips* — o cliente troca fichas por saldo | **+** |

Regras aplicadas a todas as transações:

- Só clientes com estado `active` podem fazer transações.
- O saldo **nunca fica negativo**.
- A transação e o novo saldo são guardados em conjunto: ou ficam ambos gravados, ou nenhum.

```text title="Register deposit"
Customer ID: 1
  João Costa | status: active | balance: 0.00 EUR
Amount (EUR): 500
Description: Depósito inicial

  Deposit registered (transaction 1).
  New balance: 500.00 EUR
```

### Cancelar uma transação

*Cancel transaction* anula o efeito de uma transação no saldo do cliente. A transação não é apagada: fica no histórico com o estado `cancelled`.

Não é possível cancelar uma transação já cancelada, nem quando o cancelamento deixaria o saldo negativo.

## Despesas

As despesas do casino são registadas por categoria: `salaries`, `maintenance`, `utilities`, `marketing`, `supplies` ou `other`.

Operações: *Register expense*, *List expenses* (com o total) e *Delete expense*.

## Relatórios e estatísticas

| Relatório | O que mostra |
| :-- | :-- |
| *Revenue and expenses* | Receita de jogo, despesas e resultado líquido de um período |
| *Financial report* | Relatório completo de um período, que pode ser guardado em ficheiro |
| *Game statistics* | Sessões, jogadores, apostas, prémios e margem de cada jogo |
| *Casino financial summary* | Resumo de todo o casino desde o início |

Os valores são calculados assim:

> **Receita de jogo** = total apostado − total pago aos jogadores
>
> **Resultado líquido** = receita de jogo − despesas

O período pedido começa, por omissão, no primeiro dia do mês atual e termina hoje.

### Relatório financeiro

```text title="Financial report"
====================================================
  CASINO FINANCIAL REPORT
====================================================
  Period    : 2026-12-01 to 2026-12-14
  Generated : 2026-12-14 15:34:08

  CASH MOVEMENTS
  Deposits                              500.00 EUR
  Withdrawals                             0.00 EUR
  Chips bought                          200.00 EUR
  Chips exchanged                         0.00 EUR

  GAMING
  Total bets                            150.00 EUR
  Paid to players                       100.00 EUR
  Gaming revenue                         50.00 EUR

  EXPENSES
  (no expenses in this period)
  Total expenses                          0.00 EUR

  ------------------------------------------------
  NET RESULT                             50.00 EUR
====================================================
```

Ao responder `y` à pergunta *Save the report to a text file?*, o relatório é guardado na pasta `reports/`, com o nome `financial_report_<início>_to_<fim>.txt`.

### Estatísticas por jogo

Os jogos aparecem do mais rentável para o menos rentável:

```text title="Game statistics"
  Game      | Sessions | Players | Total bets | Paid out   | House result | Margin
  ----------+----------+---------+------------+------------+--------------+-------
  Blackjack | 1        | 1       | 150.00 EUR | 100.00 EUR | 50.00 EUR    | 33.3%

  Most profitable game: Blackjack
```
