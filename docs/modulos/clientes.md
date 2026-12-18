---
sidebar_position: 2
title: Clientes e jogadores
description: Registo de clientes, estados de conta, saldo e histórico de atividade.
---

# Clientes e jogadores

Opção **2. Customers and players** do menu principal. Guarda a ficha de cada jogador, o seu saldo e tudo o que fez no casino.

## Ficha do cliente

| Campo | Regras |
| :-- | :-- |
| Nome | Obrigatório |
| NIF | Exatamente 9 dígitos, único |
| Email | Formato válido (`nome@dominio.pt`), único |
| Telefone | Opcional |
| Data de nascimento | Formato `AAAA-MM-DD`; o cliente tem de ter **pelo menos 18 anos** |
| Saldo | Começa em 0 € e só muda através de [transações](./financas-e-relatorios.md#transações) |
| Estado | Começa como `active` |

## Operações

| Operação | Opções do menu |
| :-- | :-- |
| Criar | *Register customer* |
| Consultar | *List customers* · *List customers by status* · *Search customers* · *View customer details* |
| Atualizar | *Edit customer* · *Change customer status* |
| Remover | *Delete / deactivate customer* |

A pesquisa aceita parte do nome, o ID ou o NIF completo.

```text title="View customer details"
  ID            : 1
  Name          : João Costa
  Tax ID        : 123456789
  Email         : joao@mail.pt
  Phone         : 961234567
  Birth date    : 1990-05-12 (36 years)
  Balance       : 300.00 EUR
  Status        : active
  Registered on : 2026-12-14 15:34:08
```

## Estados da conta

| Estado | Significado | Pode jogar e movimentar saldo? |
| :-- | :-- | :-: |
| `active` | Cliente ativo | Sim |
| `suspended` | Suspenso temporariamente | Não |
| `blocked` | Bloqueado | Não |
| `inactive` | Desativado (o histórico mantém-se) | Não |

### Desativar ou apagar?

Em *Delete / deactivate customer* há duas ações:

- **Desativar**: muda o estado para `inactive` e mantém todos os registos. É a opção recomendada.
- **Apagar**: remove o cliente de forma definitiva. Só é possível quando o saldo é 0 € e não existe qualquer histórico.

:::info
Esta regra garante que os registos financeiros do casino ficam sempre completos e corretos.
:::

## Informação financeira e histórico

*Balance and financial information* resume a atividade de um jogador:

```text title="Balance and financial information"
  Customer             : João Costa (ID 1)
  Status               : active
  Current balance      : 300.00 EUR
  Total deposited      : 500.00 EUR
  Total withdrawn      : 0.00 EUR
  Chips bought         : 200.00 EUR
  Chips exchanged      : 0.00 EUR
  Game sessions played : 1
  Total bet            : 150.00 EUR
  Total won            : 100.00 EUR
  Gaming result        : -50.00 EUR
```

*Player activity history* junta numa só tabela as transações e as sessões de jogo, das mais recentes para as mais antigas. As transações canceladas aparecem assinaladas como `(cancelled)`.
