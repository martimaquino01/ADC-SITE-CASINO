---
sidebar_position: 1
title: Funcionários e acessos
description: Gestão de funcionários, funções, permissões e palavras-passe.
---

# Funcionários e acessos

Opção **1. Employees and access control** do menu principal. Gere quem trabalha no casino e o que cada pessoa pode fazer na aplicação.

## Funcionários

Cada funcionário tem nome, email, telefone, nome de utilizador, função, salário mensal, data de contratação e estado (ativo ou inativo). O **email** e o **nome de utilizador** são únicos.

| Operação | Opções do menu |
| :-- | :-- |
| Criar | *Register employee* |
| Consultar | *List employees* · *View employee details* |
| Atualizar | *Edit employee* · *Reset employee password* |
| Remover | *Remove employee* |

```text title="List employees"
  ID | Name          | Role     | Email            | Phone     | Status
  ---+---------------+----------+------------------+-----------+-------
  1  | Administrator | admin    | admin@casino.com | -         | active
  2  | Ana Silva     | croupier | ana@casino.com   | 912345678 | active
```

:::warning[Regras de proteção]
- Ninguém pode remover a sua própria conta.
- O **último administrador ativo** não pode ser removido nem perder a função `admin`.
:::

## Funções

Existem quatro funções predefinidas, que não podem ser apagadas:

| Função | Descrição |
| :-- | :-- |
| `admin` | Administrador do sistema, com acesso total |
| `manager` | Gerente do casino |
| `employee` | Funcionário (caixa, receção, segurança) |
| `croupier` | Conduz os jogos nas mesas |

Em *Manage roles and permissions* é possível criar funções novas, alterar a descrição de uma função e apagar funções criadas por si, desde que nenhum funcionário as tenha.

## Permissões

O acesso aos módulos é controlado por permissões atribuídas a cada função. Estas são as permissões de origem:

| Permissão | Dá acesso a | admin | manager | employee | croupier |
| :-- | :-- | :-: | :-: | :-: | :-: |
| `employees.view` | Consultar funcionários | Sim | Sim | | |
| `employees.manage` | Registar, editar e remover funcionários | Sim | Sim | | |
| `roles.manage` | Funções e permissões | Sim | | | |
| `customers.manage` | Módulo de clientes | Sim | Sim | Sim | |
| `games.manage` | Módulo de jogos e mesas | Sim | Sim | | Sim |
| `finance.manage` | Módulo de finanças | Sim | Sim | Sim | |

As permissões podem ser concedidas ou retiradas a qualquer função (*Grant permission* e *Revoke permission*), exceto ao `admin`, que tem sempre todas.

O menu principal adapta-se a quem entra. Um croupier, por exemplo, vê apenas:

```text title="Menu principal de um croupier"
===================================================
  CASINO MANAGEMENT SYSTEM - Ana Silva (croupier)
===================================================
  1. Games and tables
  2. Change my password
  0. Logout and exit
```

## Palavras-passe

- Têm pelo menos **6 caracteres** e são pedidas duas vezes, para confirmação.
- Ficam escondidas enquanto são escritas (num terminal real).
- Cada funcionário pode alterar a sua (*Change my password*), indicando primeiro a atual.
- Quem gere funcionários pode definir uma nova palavra-passe para outra pessoa (*Reset employee password*).

Saiba como são guardadas em [Segurança](../tecnico/seguranca.md#palavras-passe).
