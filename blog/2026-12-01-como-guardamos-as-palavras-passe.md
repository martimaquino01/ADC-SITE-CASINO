---
slug: como-guardamos-as-palavras-passe
title: Como guardamos as palavras-passe
description: Porque é que a aplicação nunca guarda palavras-passe e como funciona o PBKDF2 com salt.
authors: [martim]
tags: [seguranca, python]
---

Numa aplicação que gere dinheiro, as palavras-passe dos funcionários são o primeiro ponto a proteger. A regra é simples: **a aplicação nunca as guarda**.

{/* truncate */}

## Guardar sem guardar

Em vez da palavra-passe, a base de dados guarda um *hash*: o resultado de uma função que é fácil de calcular num sentido e praticamente impossível de inverter. No login, a aplicação calcula o *hash* do que foi escrito e compara-o com o que está guardado.

Mas nem todos os *hashes* são iguais:

| Abordagem | Problema |
| :-- | :-- |
| Texto simples | Quem aceder à base de dados vê todas as palavras-passe |
| *Hash* simples (ex.: SHA-256) | Palavras-passe iguais dão *hashes* iguais, e é muito rápido testar milhões de hipóteses |
| **PBKDF2 com *salt*** | Cada *hash* é único e cada tentativa é deliberadamente lenta |

## Os três ingredientes

1. **Salt aleatório** — 16 bytes gerados com `os.urandom` para cada palavra-passe. Duas pessoas com a mesma palavra-passe ficam com *hashes* diferentes.
2. **Muitas iterações** — o PBKDF2 repete o SHA-256 100 000 vezes. Para quem faz login, a diferença é impercetível; para quem tenta adivinhar milhões de palavras-passe, é enorme.
3. **Comparação em tempo constante** — `hmac.compare_digest` demora sempre o mesmo tempo, para que a duração da resposta não dê pistas.

Na base de dados fica apenas algo como `salt$hash`:

```text
3f9a…c21e$8b04…77d2
```

## Tudo na biblioteca padrão

O melhor? Nada disto precisa de bibliotecas externas: `hashlib`, `hmac` e `os` fazem parte do Python. O código completo está na página de [Segurança](/docs/tecnico/seguranca).
