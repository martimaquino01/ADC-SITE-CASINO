---
description: Aplicação de consola em Python para gerir um casino — funcionários, clientes, jogos, mesas e finanças.
hide_table_of_contents: true
---

# Todo o casino, numa só consola

A Gestão do Casino é uma aplicação de consola em Python para gerir um casino: funcionários, clientes, mesas de jogo e finanças, com controlo de acessos por função e relatórios por período.

[Instalação](/docs/instalacao) · [Documentação](/docs/intro) · [Sobre](/sobre)

```text title="python main.py"
====================================================
  CASINO MANAGEMENT SYSTEM - Administrator (admin)
====================================================
  1. Employees and access control
  2. Customers and players
  3. Games and tables
  4. Finance and reports
  5. Change my password
  0. Logout and exit
Choose an option:
```

## Módulos

1. [Funcionários e acessos](/docs/modulos/funcionarios) — funcionários, funções e permissões.
2. [Clientes e jogadores](/docs/modulos/clientes) — fichas com validação de NIF e idade, saldo e histórico.
3. [Jogos e mesas](/docs/modulos/jogos-e-mesas) — jogos, mesas, croupiers e sessões com registo de apostas.
4. [Finanças e relatórios](/docs/modulos/financas-e-relatorios) — depósitos, fichas, despesas e relatórios por período.

## Experimentar

Só é preciso o Python 3. Na pasta do programa, execute:

```bash
cd "Programa - Gestão do Casino"
python main.py
```

Entre com `admin` / `admin123` e altere a palavra-passe logo no primeiro acesso.
