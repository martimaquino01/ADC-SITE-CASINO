---
sidebar_position: 3
title: Segurança
description: Como a aplicação protege palavras-passe, controla acessos e evita dados inválidos.
---

# Segurança

## Palavras-passe

As palavras-passe **nunca são guardadas**. A aplicação guarda apenas um *hash* calculado com o algoritmo **PBKDF2-HMAC-SHA256**, com 100 000 iterações[^1] e um *salt* aleatório de 16 bytes, diferente para cada palavra-passe.

```python title="employees/employees.py"
HASH_ITERATIONS = 100_000

def hash_password(password):
    salt = os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt,
                                 HASH_ITERATIONS)
    return f"{salt.hex()}${digest.hex()}"


def verify_password(password, stored_hash):
    salt_hex, digest_hex = stored_hash.split("$")
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(),
                                 bytes.fromhex(salt_hex), HASH_ITERATIONS)
    return hmac.compare_digest(digest.hex(), digest_hex)
```

- O *salt* faz com que duas palavras-passe iguais tenham *hashes* diferentes.
- As muitas iterações tornam muito lento adivinhar palavras-passe por tentativa e erro.
- `hmac.compare_digest` compara os valores em tempo constante, sem revelar pistas pelo tempo de resposta.

## Início de sessão

```mermaid
sequenceDiagram
    actor F as Funcionário
    participant A as Aplicação
    participant BD as casino.db
    F->>A: utilizador e palavra-passe
    A->>BD: procura o funcionário
    BD-->>A: hash guardado e estado
    A->>A: verify_password()
    alt palavra-passe correta e conta ativa
        A-->>F: menu principal da sua função
    else falhou
        A-->>F: nova tentativa (máximo 3)
    end
```

- São permitidas **3 tentativas**; à terceira falha o programa termina.
- Contas inativas não conseguem entrar.
- A palavra-passe não aparece no ecrã enquanto é escrita (num terminal real).

## Controlo de acessos

Os menus são construídos a partir das permissões: cada opção só aparece se a função do utilizador a permitir. A função `admin` tem sempre todas as permissões:

```python title="employees/employees.py"
def has_permission(user, permission):
    if user["role"] == "admin":
        return True
    return fetch_one(
        "SELECT 1 FROM role_permissions WHERE role_id = ? AND permission = ?",
        (user["role_id"], permission),
    ) is not None
```

## Proteção dos dados

| Risco | Proteção |
| :-- | :-- |
| Injeção de SQL | Todas as consultas usam parâmetros (`?`), nunca texto concatenado |
| Dados inválidos | Validação de todos os campos antes de gravar |
| Gravações a meio | Operações relacionadas são guardadas numa única transação |
| Perda de histórico | Clientes, jogos e mesas com histórico são desativados em vez de apagados |
| Ficar sem administrador | O último administrador ativo não pode ser removido nem despromovido |

:::danger[Em produção]
A conta predefinida `admin` / `admin123` existe apenas para o primeiro acesso. A sua palavra-passe deve ser alterada de imediato.
:::

[^1]: As recomendações atuais da OWASP apontam para 600 000 iterações com PBKDF2-HMAC-SHA256. O valor pode ser aumentado alterando a constante `HASH_ITERATIONS`, à custa de um login ligeiramente mais lento.
