---
sidebar_position: 1
title: Arquitetura
description: Organização do código-fonte, dependências entre módulos e funções auxiliares.
---

# Arquitetura

A aplicação segue uma estrutura simples: um ponto de entrada (`main.py`), um pacote `core` com o código partilhado e um pacote por cada módulo funcional.

## Estrutura de pastas

```text
Programa - Gestão do Casino/
├── main.py                  # ponto de entrada: login e menu principal
├── core/
│   ├── db.py                # base de dados SQLite: esquema e consultas
│   └── utils.py             # consola: input, validação, tabelas e menus
├── employees/
│   └── employees.py         # funcionários, funções, permissões e login
├── customers/
│   └── customers.py         # clientes e jogadores
├── games_tables/
│   └── games_tables.py      # jogos, mesas e sessões de jogo
├── finance_reports/
│   └── finance_reports.py   # transações, despesas e relatórios
├── casino.db                # criado na primeira execução
└── reports/                 # criada ao guardar o primeiro relatório
```

Cada pasta tem também um ficheiro `__init__.py`, que a transforma num pacote Python e descreve o seu conteúdo.

## Dependências entre módulos

Os módulos funcionais não dependem uns dos outros: comunicam apenas através da base de dados e usam as funções comuns do `core`.

```mermaid
flowchart TD
    main[main.py] --> employees & customers & games[games_tables] & finance[finance_reports]
    employees & customers & games & finance --> utils[core/utils.py] & db[core/db.py]
    db --> sqlite[(casino.db)]
```

## Ponto de entrada

O `main.py` pede o login e constrói o menu principal apenas com os módulos permitidos à função do utilizador:

```python title="main.py" {6-15}
user = employees.login()
if user is None:
    return

# only show the modules allowed for the role of the user
options = []
if any(employees.has_permission(user, p)
       for p in ("employees.view", "employees.manage", "roles.manage")):
    options.append(("Employees and access control", lambda: employees.menu(user)))
if employees.has_permission(user, "customers.manage"):
    options.append(("Customers and players", customers.menu))
if employees.has_permission(user, "games.manage"):
    options.append(("Games and tables", games.menu))
if employees.has_permission(user, "finance.manage"):
    options.append(("Finance and reports", finance.menu))
options.append(("Change my password", lambda: employees.change_password(user)))

run_menu(f"CASINO MANAGEMENT SYSTEM - {user['name']} ({user['role']})",
         options, exit_label="Logout and exit")
```

## Menus

Todos os menus da aplicação usam a mesma função, `run_menu`. Cada opção é um par *(texto, função)*, o que torna simples acrescentar novas opções:

```python title="core/utils.py" showLineNumbers
def run_menu(title, options, exit_label="Back"):
    while True:
        print_header(title)
        for number, (label, _) in enumerate(options, start=1):
            print(f"  {number}. {label}")
        print(f"  0. {exit_label}")
        choice = input("Choose an option: ").strip()
        if choice == "0":
            return
        if choice.isdigit() and 1 <= int(choice) <= len(options):
            options[int(choice) - 1][1]()
        else:
            print("  Invalid option.")
```

## Funções auxiliares

O módulo `core/utils.py` reúne as funções de consola usadas por todos os módulos:

| Função | Para que serve |
| :-- | :-- |
| `read_text` | Lê texto, com valor por omissão e campos obrigatórios |
| `read_int` · `read_float` | Lê números dentro de limites (aceita vírgula decimal) |
| `read_email` · `read_date` | Lê e valida emails e datas `AAAA-MM-DD` |
| `read_option` | Mostra uma lista numerada e devolve a opção escolhida |
| `read_password` | Lê uma palavra-passe sem a mostrar no ecrã |
| `confirm` | Faz uma pergunta de sim/não |
| `print_table` · `print_details` | Mostram tabelas e fichas com colunas alinhadas |
| `money` | Formata valores em euros (`1,234.50 EUR`) |

## Documentação do código

Todas as funções e módulos têm *docstrings* no formato Google (`Args:`, `Returns:`), em inglês, o que permite gerar documentação automática com ferramentas como o `pydoc`:

```bash
python -m pydoc customers.customers
```
