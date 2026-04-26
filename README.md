# BARRA · registre cada repetição

Aplicação web para acompanhar a progressão de carga em treinos de musculação.
Construída para uso durante o treino — interface mobile-first, contraste alto,
botões grandes, dados protagonistas.

## Filosofia

- **Local-first.** Os dados ficam apenas neste dispositivo. Sem servidor,
  sem nuvem, sem cadastro de e-mail. Funciona offline.
- **Senha mestra.** Autenticação por senha definida no primeiro acesso
  (hashada com SHA-256 + salt em 1k iterações via Web Crypto).
- **Brutalista.** Tipografia condensada (Anton), monoespaçada precisa
  (JetBrains Mono), preto profundo + amarelo elétrico.

## Stack

- Next.js 16 (App Router) · React 19
- TypeScript · Tailwind CSS 3
- Zustand 5 com persistência via `localStorage`
- Recharts para curvas de progressão
- Web Crypto API para hash de senha
- PWA (manifest + ícones gerados em runtime via `next/og`)

## Funcionalidades

- Onboarding com nome + senha mestra
- Bloqueio em cada nova sessão (re-entrada com senha)
- Mais de 60 exercícios pré-cadastrados em PT-BR
- Criação de exercícios personalizados
- Treino ativo com cronômetro, log de séries (carga × repetições)
- Sugestão da última carga registrada para cada exercício
- Histórico agrupado por mês
- Curva de carga e 1RM estimado (Epley) por exercício
- Estatísticas: sequência (streak), volume mensal, sessões
- Exportar / importar backup em JSON

## Rodando localmente

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # build de produção
```

## Estrutura

```
app/
  (auth)/setup, /entrar    # onboarding e login
  (app)/                   # rotas protegidas
    inicio                 # dashboard
    treino                 # treino ativo
    historico              # treinos passados
    progresso              # progressão por exercício
    ajustes                # backup, sair, resetar
  manifest.ts              # PWA
  icon.tsx, apple-icon.tsx # ícones gerados via next/og
components/
  ui/                      # primitives
  workout/                 # picker, set editor, dialogs
  charts/                  # ProgressChart (Recharts)
lib/
  store.ts                 # Zustand store + persist
  auth.ts                  # hash de senha (Web Crypto)
  exercises.ts             # biblioteca padrão
  types.ts, utils.ts
```

## Privacidade

Os dados nunca saem do dispositivo. Não há servidor que armazene seus
treinos, sua senha ou seu nome. Resetar pelos Ajustes apaga tudo
localmente — não há recuperação.

---

Construído ponta a ponta com [Claude Code](https://claude.com/claude-code).
