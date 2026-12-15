---
sidebar_position: 2
title: Base de dados
description: Esquema da base de dados SQLite, relações entre tabelas e regras de integridade.
---

# Base de dados

Os dados ficam num único ficheiro **SQLite**, `casino.db`, criado automaticamente na pasta do programa. O esquema está definido em `core/db.py`.

## Diagrama

```mermaid
erDiagram
    ROLES ||--o{ ROLE_PERMISSIONS : "tem"
    ROLES ||--o{ EMPLOYEES : "atribuída a"
    EMPLOYEES |o--o{ GAME_TABLES : "croupier de"
    EMPLOYEES |o--o{ GAME_SESSIONS : "conduz"
    GAMES ||--o{ GAME_TABLES : "jogado em"
    GAME_TABLES ||--o{ GAME_SESSIONS : "acolhe"
    GAME_SESSIONS ||--o{ SESSION_PLAYERS : "inclui"
    CUSTOMERS ||--o{ SESSION_PLAYERS : "joga em"
    CUSTOMERS |o--o{ TRANSACTIONS : "realiza"

    ROLES {
        int id PK
        text name UK
        text description
    }
    ROLE_PERMISSIONS {
        int role_id PK, FK
        text permission PK
    }
    EMPLOYEES {
        int id PK
        text name
        text email UK
        text phone
        int role_id FK
        text username UK
        text password_hash
        real salary
        text hire_date
        int active
    }
    CUSTOMERS {
        int id PK
        text name
        text tax_id UK
        text email UK
        text phone
        text birth_date
        real balance
        text status
        text created_at
    }
    GAMES {
        int id PK
        text name UK
        text category
        real min_bet
        real max_bet
        text description
        int available
    }
    GAME_TABLES {
        int id PK
        int number UK
        int game_id FK
        int capacity
        text status
        int croupier_id FK
    }
    GAME_SESSIONS {
        int id PK
        int table_id FK
        int croupier_id FK
        text start_time
        text end_time
        text status
    }
    SESSION_PLAYERS {
        int id PK
        int session_id FK
        int customer_id FK
        real total_bet
        real total_won
    }
    TRANSACTIONS {
        int id PK
        int customer_id FK
        text type
        real amount
        text status
        text description
        text created_at
    }
    EXPENSES {
        int id PK
        text category
        real amount
        text description
        text expense_date
    }
```

## Tabelas

| Tabela | Módulo | Conteúdo |
| :-- | :-- | :-- |
| `roles` | Funcionários | Funções (admin, manager, employee, croupier e personalizadas) |
| `role_permissions` | Funcionários | Permissões de cada função |
| `employees` | Funcionários | Funcionários e as suas credenciais |
| `customers` | Clientes | Clientes, saldo e estado da conta |
| `games` | Jogos e mesas | Jogos e limites de aposta |
| `game_tables` | Jogos e mesas | Mesas, capacidade, estado e croupier |
| `game_sessions` | Jogos e mesas | Sessões de jogo de cada mesa |
| `session_players` | Jogos e mesas | Jogadores de cada sessão e os seus totais |
| `transactions` | Finanças | Depósitos, levantamentos e operações com fichas |
| `expenses` | Finanças | Despesas do casino |

## Regras de integridade

A própria base de dados garante a consistência dos dados:

- **Chaves estrangeiras ativas** (`PRAGMA foreign_keys = ON`) em todas as ligações.
- **Valores únicos** — NIF e email dos clientes, email e utilizador dos funcionários, nome dos jogos, número das mesas.
- **Restrições `CHECK`** nos estados e tipos permitidos e nos valores positivos:

```sql title="core/db.py — tabela transactions"
CREATE TABLE IF NOT EXISTS transactions (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER REFERENCES customers(id),
    type        TEXT    NOT NULL
                CHECK (type IN ('deposit', 'withdrawal', 'chip_purchase', 'chip_exchange')),
    amount      REAL    NOT NULL CHECK (amount > 0),
    status      TEXT    NOT NULL DEFAULT 'completed'
                CHECK (status IN ('completed', 'cancelled')),
    description TEXT,
    created_at  TEXT    NOT NULL
);
```

## Ligação e transações

Todas as operações passam pelo gestor de contexto `get_connection`. Se algo falhar a meio de um bloco, nenhuma alteração é guardada:

```python title="core/db.py"
@contextmanager
def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # rows can be read like dictionaries: row["name"]
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        # highlight-next-line
        conn.commit()
    except Exception:
        # highlight-next-line
        conn.rollback()
        raise
    finally:
        conn.close()
```

É assim, por exemplo, que um depósito e o novo saldo do cliente são gravados em conjunto:

```python title="finance_reports/finance_reports.py (excerto simplificado)"
with get_connection() as conn:
    conn.execute("INSERT INTO transactions (...) VALUES (?, ?, ?, ?, ?)", (...))
    conn.execute("UPDATE customers SET balance = ROUND(balance + ?, 2) WHERE id = ?",
                 (change, customer["id"]))
```

:::tip
Para explorar a base de dados fora da aplicação, abra o ficheiro `casino.db` com uma ferramenta como o [DB Browser for SQLite](https://sqlitebrowser.org/).
:::
