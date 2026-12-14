---
sidebar_position: 3
title: Jogos e mesas
description: Catálogo de jogos, mesas de jogo, croupiers e sessões de jogo.
---

# Jogos e mesas

Opção **3. Games and tables** do menu principal. Está dividido em três submenus: **Games**, **Tables** e **Game sessions**.

## Jogos

Cada jogo tem um nome único, uma categoria, limites de aposta e uma descrição opcional.

| Campo | Regras |
| :-- | :-- |
| Nome | Único (maiúsculas e minúsculas não contam) |
| Categoria | `cards`, `roulette`, `dice`, `slots` ou `other` |
| Aposta mínima | Pelo menos 0,01 € |
| Aposta máxima | Igual ou superior à mínima |
| Disponível | Os jogos indisponíveis não abrem mesas nem sessões |

Operações: *Register game*, *List all games*, *List available games*, *View game details*, *Edit game* e *Remove game*.

:::tip
Um jogo que já tenha mesas não pode ser removido. Em vez disso, edite-o e marque-o como **não disponível**.
:::

## Mesas

| Campo | Regras |
| :-- | :-- |
| Número | Único; é por ele que a mesa é escolhida |
| Jogo | Tem de estar disponível |
| Capacidade | De 1 a 20 jogadores |
| Estado | `available`, `occupied` ou `closed` |
| Croupier | Um funcionário ativo com a função `croupier` (opcional) |

Operações: *Register table*, *List tables*, *Change table status*, *Assign croupier to table* e *Remove table*.

O estado da mesa muda automaticamente com as sessões de jogo:

```mermaid
stateDiagram-v2
    direction LR
    [*] --> available: Register table
    available --> occupied: Start session
    occupied --> available: Close session
    available --> closed: Change table status
    closed --> available: Change table status
```

:::note
Mesas com sessões no histórico não podem ser removidas — mude o estado para `closed`. O estado de uma mesa com uma sessão aberta só muda quando a sessão fecha.
:::

## Sessões de jogo

Uma sessão representa um período de jogo numa mesa. O ciclo completo é:

1. **Start session** — a mesa tem de estar `available`, o jogo disponível e a mesa com croupier. A mesa passa a `occupied`.
2. **Add player to session** — só clientes `active`, sem ultrapassar a capacidade da mesa e sem repetir jogadores.
3. **Record bet** — regista o valor apostado (dentro dos limites do jogo) e o valor ganho (0 se a aposta foi perdida).
4. **Close session** — fecha a sessão, liberta a mesa e mostra os totais.

```text title="Record bet" {8}
  Customer ID | Name       | Total bet | Total won | Result
  ------------+------------+-----------+-----------+---------
  1           | João Costa | 0.00 EUR  | 0.00 EUR  | 0.00 EUR
Customer ID: 1
Amount bet (5.00 EUR to 500.00 EUR): 50
Amount won (0 if the bet was lost): 100

  Bet recorded. Result for João Costa: 50.00 EUR
```

O **resultado da casa** de uma sessão é o total apostado menos o total pago aos jogadores:

```text title="Close session"
  Session 1 closed.
  Total bet       : 150.00 EUR
  Paid to players : 100.00 EUR
  House result    : 50.00 EUR
```

Em *List sessions* e *View session details* é possível consultar as sessões abertas e fechadas, com os respetivos jogadores e resultados.
